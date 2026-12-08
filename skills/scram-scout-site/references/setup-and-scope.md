# Setting up a scouting run, and deciding the scope

## 1. Ask the user first (one message)

Ask everything at once, with defaults, so the user can answer in one go:

> Before I explore **{site}**:
> 1. **Focus:** anything to concentrate on, or to ignore? (Default: the core product, none of
>    the company pages around it.)
> 2. **How I explore:** **Safe** (recommended): I only open menus, tabs, dialogs and pages, and type
>    into search boxes. **Full**: I may also click likes, follows, bookmarks and switches in your
>    own account to see what they do, undoing each one straight away. I never post, send, delete,
>    pay or change your account either way.
> 3. **How much:** about 20 kinds of screen (more for a big app, fewer for a quick look).
> 4. **Account:** does the app need you signed in? If so, I'll open it and you sign in yourself.

Record the answers in `run.md` under "Instructions". The user's instructions override everything
in this skill: never explore areas they said to ignore, and explore areas they said to focus on
first.

### Turning "ignore" into addresses to avoid

For every area the user wants ignored, write down the address fragments that lead to it, as you
find them (for example `/i/grok`, `/premium`, `/ads`). Never visit any address that contains one.
Rules: at least 3 characters, never just `/`, and never a fragment that would also match a kept
feature (`/settings` would also block `/settings/notifications`).

## 2. Open the site in its own tab

Use one tab for the whole exploration and leave the user's other tabs alone. If a click opens a
second tab, look at it, note it, close it if your browser allows, and carry on in yours.

## 3. Make sure you're in the product, signed in

On the first screen, before anything else:

- **Redirected to a subdomain of the same site?** (`monday.com` sending a signed-in user to
  `yourname.monday.com`.) That's the app: treat it as part of the site from now on.
- **Is this the product or its public website?** Signs you're signed in: an avatar or account
  menu, the user's own workspaces, boards, inbox or projects, "Log out" in a menu. Signs you're
  not: "Log in", "Sign in", "Sign up", "Get started", "Start free trial", or a hero section selling
  the product with pricing.
- **Public site with a link into the app** ("Go to my workspace", "Open app", "Dashboard", or a
  link to `app.example.com`): go there and start from it. Decide the scope from the real app, not
  from the marketing page.
- **Not signed in:** stop and ask the user to sign in (or sign up) **themselves** in your tab and
  open the app's main screen (their workspace, boards, feed…). Then carry on from wherever the tab
  is: if that's a subdomain of the site, it's part of the site too. Never ask for their password.
- **The user doesn't want to sign in:** explore what's public, fill the gaps from the help centre
  ([references/without-a-browser.md](without-a-browser.md)), and mark those parts "documented".

Note in `run.md` where the app lives (all its addresses).

## 4. Decide the scope (the core features)

From what you already know (`knowledge.md`, [references/prior-knowledge.md](prior-knowledge.md)), the best-of list
([references/best-of.md](best-of.md)), and the first real app screen (its navigation, the links you can see,
its visible text), decide:

- **product:** one line on what it is and who uses it.
- **core:** the features to explore and rebuild, most important first (typically 6 to 14). Each
  with **why** (its value to users and, for anything Scram limits, how it'll be simplified: "the
  screen refreshes itself every few seconds instead of live updates") and the address fragments that lead to it, if any.
- **skip:** the features not to rebuild, each with **why**, naming the reason: not functional
  (marketing, legal, help, careers, pricing and billing, ads), admin or enterprise plumbing (single
  sign-on, permission consoles, audit logs), the effort far outweighs the value, or Scram can't do
  it (section 6). And their address fragments.
- **avoid:** address fragments never to visit: only the skipped features' own fragments.

Think critically about each feature:
- **Value:** do users really use it to get their work done, or is it marketing, upsell,
  admin-only or rarely touched?
- **Effort in Scram:** can Scram build a working version without heroic effort? Ordinary work
  (pages, tables, forms, lists, filters, dashboards from the user's data, settings, rich
  interactions like drag and drop) is fine: Scram's AI does the building. Too much means it
  needs something on Scram's "can't do" list, or a huge separate system (a full automation engine,
  an integrations marketplace, AI agents, video calls).

Every best-of item is core. If one needs something on Scram's "can't do" list (section 6), keep
it as the nearest version and make that one of the user's questions: never drop it quietly.

Keep a feature when its value is real and the effort reasonable. Don't skip a feature just
because it isn't the very centre of the product: saved views, favourites, dashboards built from
the user's own data, inbox and notifications, search, settings the user changes, sharing and
member lists all count when Scram can build them.

Write the scope in `run.md` and show the user a short version ("I'll explore: boards, cards,
comments, labels, search, notifications. Skipping: automations (Scram can't run scheduled jobs),
the template gallery, billing."). Let them correct it before you go on.

## 5. Product focus: build the product, not the company

The goal is what users do **in** the app, not the company around it. Spend the screen budget on
core product functionality:
- **Social and content products:** writing and viewing content (composing posts, the feed or
  timeline, post detail with replies and threads, reposts and quotes, likes, media, polls),
  profiles and following, messages, notifications, search and explore, lists, bookmarks,
  communities, the user's own settings.
- **Work tools:** everything users work in: workspaces, boards, projects and sheets and their
  views (table, board, calendar, timeline, form), item and record detail, docs, dashboards built
  from the user's own data, favourites, inbox and notifications, "my work" and "assigned to me",
  search, members and sharing.

Never queue or click into business areas. Skip any address whose **first** path segment is one
of: about, about-us, company, privacy, tos, terms, legal, cookie(s), cookie-policy, careers, jobs,
press, media-kit, newsroom, investor(s), ir, advertising (and ads, advertise…), business, brand,
brand-toolkit, marketing, enterprise, partner(s), affiliate(s), help, support, faq, contact,
contact-us, developer(s), developer-platform, api-docs, docs, status, blog, premium, pricing,
plans, upgrade, checkout, billing, download(s), get-app, imprint, sitemap, safety, transparency,
rules, policies, policy, accessibility, licence(s) / license(s), trust, security-center. (Only the
first segment: `/settings/privacy` is a product page and stays reachable.) Links to other sites
and other subdomains (`business.x.com`, `help.example.com`) aren't followed either.

In the spec, business elements on a screen (footer links, ads, help links, upsell banners,
app-download prompts) get one line saying they exist as static links: no components, workflows
or backend theory for them. In the build, a visibly inactive placeholder is enough.

## 6. What Scram can't do yet (for scope decisions)

Scram builds web apps with pages, components (including custom ones and rich interactions such
as drag and drop, inline editing, keyboard shortcuts and live previews), workflows, a built-in
PostgreSQL database with row-level security ("Table Security"), users with sign-in and roles,
file uploads, and calls to other services' APIs. From Scram's public documentation, it can't yet:
- push live updates to the screen (live chat, presence, live notifications): instead, a screen
  that must stay current has a small timer that refreshes its data every few seconds;
- run scheduled jobs, or background jobs over many records;
- run database triggers (the workflow that writes a row does its side effects itself);
- do fuzzy, full-text or "smart" search (only simple text matching);
- draw charts (show numbers as cards, tables, meters or progress bars);
- show interactive maps or do location features;
- keep uploaded files private behind expiring links (uploads have public addresses);
- set per-page search-engine data, or add tracking and chat-widget scripts;
- let other tools connect to its database directly; IP allow-lists; cookie-consent gating;
  shorter sign-in sessions; checking incoming webhook signatures; services that need
  server-signed tokens (some video, chat and search services).

Payments, email to real customers and social sign-in need accounts only the user can set up:
note them, don't skip them.
