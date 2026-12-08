# TypeScript briefs: for big requests only

**Use a TypeScript brief only when a request is big.** Most requests stay plain English: a field, a
colour, a page tweak, a bug fix, one small feature.

Use a brief when the request is any of these:
- a whole app, or a large feature (more than about 2 tables, 2 pages, or an integration);
- more than you could describe clearly in a short message (roughly 1,500+ characters);
- something that needs a strict build order (tables, then pages, then integrations).

Then don't send it all at once. Break it into **batches**, each one message with a "Done when"
line a person can check, and send them one at a time. A brief is pseudo-code that Scram's AI
reads very precisely: `interface` = a table, `enum` = a dropdown, `function` = an action,
`Page*` = a page, comments = rules. It is never compiled.

Planned builds from research (step files, the [`scram-plan-build`](../../scram-plan-build/SKILL.md) skill) use the same conventions
for their precise parts, with the explaining parts in plain words around them.

## The routine

1. **Write the brief** from [assets/brief-template.ts](../assets/brief-template.ts): the CONVENTIONS block, a BUILD LOG, then
   `// BATCH n — title` sections, each with a `// Done when: …` line. Themes are not written by
   hand in a brief: batch 0 is the theme (if you have the [`scram-design`](../../scram-design/SKILL.md) skill, it has Scram's
   theme rules, examples and the exact theme message).
2. **Keep it as a file** if you can write files (for example `scram-run/<app>/brief.ts`), so it
   outlives any one chat; otherwise keep it in your conversation and show it to the user.
3. **Send one batch**, as one message in Scram's AI chat, in this shape:

   ```text
   This is batch <n> of a staged brief, written as TypeScript: it describes the app (interfaces are tables, enums are dropdowns, functions are actions, Page* are pages, comments are rules); it is not code to run. Read the conventions first. Then build ONLY this batch. When it's built, do the read-back the batch asks for (if it gives one), tell me anything you'd like me to answer, and stop.

   Before this batch:
   <the preamble: answers to its questions from the last batch, fixes to make first>

   <the brief's CONVENTIONS block>

   <the batch, from its // ===== header line to the next batch's header>
   ```
   Leave out "Before this batch" when there's no preamble. Long messages: attach the text as a
   `.md` file if the chat's paperclip works, with a one-line pointer message; otherwise paste it.
4. **Approve its plan and answer its questions** as usual.
5. **Read back and check:** ask for the read-back the batch describes, then check the "Done when"
   line yourself in Run mode, using the app like a user (click, type, look).
6. **Record what was built:** add an `// AS BUILT (batch n):` block under the batch and a row in
   the BUILD LOG, and keep the file updated. Later batches are written against AS BUILT.
7. Next batch.

Scram's chat can't create a new app (frontend): create the project from the dashboard, and the
brief builds into the project that's open.

## The method in full

### 1. Why a TypeScript file
- An `interface` is a table. A field comment is that field's rule. There is no prose to misread.
- An `enum` is a dropdown. The order is the display order; the string is the label.
- A `function` is an action or endpoint. The body is pseudo-code: numbered steps, not code to run.
- A `Page*` function returns an object: that object is what must be on screen.
- Where a real Scram type exists, write the data in that shape and add `satisfies <Type>`. Themes
  are written as the exact `manageThemes` payload, so Scram's AI passes them through instead of
  interpreting them.
- One file holds spec, preamble, build log, open items and what was actually built. Nothing lives
  only in chat history.

### 2. Before the first batch
1. Create the project (and any extra frontend) by hand in the editor, or have the user do it.
   Scram's chat can't create a new app or a second app; briefs build into apps that exist.
2. Create the first admin user by hand (More → Users → Add user) and give them the role, or ask the
   user to. New accounts start with no roles, so a tester who signs up can't reach Admin until
   someone adds the role.
3. Fill in the BUILD LOG header: project name, editor URL, app id, mode.
4. Make the theme first (batch 0), checked against Scram's theme rules.

### 3. Batches
Each batch is one message. Each ends with a **Done when** line that a person can verify end to end
without reading the spec. Typical order:

| Batch | Contents | Done when (pattern) |
|---|---|---|
| 0 | Theme only | The theme's own Done-when line holds in Run mode |
| 1 | Tables, the one page that is the product, Admin | Create in Admin → open the public page signed out → change from Admin → see it on the page |
| 2 | Integrations: inbound webhook, tools other systems call | One external event changes one record, with a history row, with nobody touching Admin |
| 3 | People: watchers, private access, notifications | Two people attached to one record both get the email; a private record 404s without its link |
| 4 | Public surfaces: feed, RSS, board | A record created by the integration appears publicly with no human involvement |

Rules that keep batches honest:
- **One way to do each thing.** Say which action is the ONLY way a record is created or changed,
  and make every later batch reuse it. Webhooks call the same action as the Admin form.
- **Append-only history.** Changes are rows, never edits to previous rows.
- **Automatic moves go forward only.** Declare the status order as a `const`. Integrations advance
  along it; humans in Admin are unrestricted. A terminal status such as "Won't do" sits outside the
  order, and automation never moves a record out of it.
- **Secrets are settings with a placeholder.** Tell Scram's AI not to invent a value and never to
  print one in chat. Rotate by replacing the value.
- **Full URLs, always.** Every link the app hands out (after-create panel, copy button, webhook
  response) is a full URL built from one `publicBaseUrl` setting. A bare `/path` looks right in the
  editor and fails everywhere else.
- **Idempotent endpoints.** Store the delivery id; the same delivery twice must not create two
  rows. Unknown ids are ignored, not errors; always return 200 with the ids handled.

### 4. The preamble
Each batch after the first goes with a short preamble above the code:
- answers to the questions Scram's AI asked at the end of the previous batch;
- fixes to carry out first, before building the new batch;
- project-wide component defaults the theme can't store (uppercase headings, mono fonts, shadows,
  focus rings);
- **self-tests**, with inputs and expected outputs, for every pure function:
  `parseIds("X-3 fix and x-012, also X-3 again") → ["X-3","X-012"]`. Scram's AI runs them and
  reports;
- the instruction to read back and to create ONE test record.

### 5. Read-back and sign-off
After each batch, ask Scram's AI to read back what it built. A read-back is a test, not a summary:
- values as built, read from the thing itself, not the values that were asked for;
- every page, including ones it added on its own (a sign-in page, an edit page where a dialog was
  specified);
- every deviation from the spec, and the reason;
- what was verified by a real call and what is still untested.

Then verify the Done-when line yourself, in Run mode or (better) at the app's own address in a
separate tab, signed out where the spec says signed out. The editor preview can show a stale build.

**Scram's AI can't verify what a page looks like.** It can't read computed colours, fonts or sizes,
or resize the window. For anything visual, look yourself: a screenshot, and where your browser
lets you run JavaScript, the computed styles of the running page. Each build has its own Run
address (`<project>.dev.scramapps.com/<buildId>/<appId>/app/`), and a theme switch makes a new
build: take the current address from the editor's preview, not from an earlier link.

**"Investigate only" isn't always respected.** Scram's AI has rebuilt components and switched themes
during an investigation it was told not to change anything in. Ask it to list everything it changed.

**Separate Scram's AI from the platform.** When it says something "isn't possible", it often means
its own tool can't do it, not that Scram can't. Try another way, or ask the user, before treating
it as a platform limit.

Record the outcome in two places in the file:
- the **BUILD LOG** table: batch, time sent, one-line result;
- an **AS BUILT** block directly under the batch's spec. It wins over the spec above it when they
  differ. Future batches are written against AS BUILT, not against the original spec.

Keep an **Open items** list in the header. Close items with `[x]` and leave them until the batch is
signed off, then prune.

### 6. Things Scram does that the brief should anticipate

Pages and components:
- **Reserved prop names:** never name a reusable component's prop `props` or `events`: every app in
  the project stops building, and the editor shows no warning.
- **Components have no id.** For in-page links, put an invisible marker element just above each
  section, and check where the markers land.
- **Breakpoints:** use the tablet style for "768 and below".
- **Email inputs** ignore the theme's background and radius.

Back end:
- **Backend steps can't run script code.** Pure parsing functions end up as SQL functions in the
  database. That's fine: self-test them.
- **Workflows can't see the raw request body,** so HMAC signatures (for example GitHub's
  `X-Hub-Signature-256`) can't be verified. The working fallback is a shared key in the URL query
  (`?key=`), which is weaker because the key appears in the sender's delivery logs. Decide up front
  whether that's acceptable.
- **Tools other AI clients call on the app (MCP endpoints):** a bare HTTP 401 makes such clients
  start an OAuth handshake, so have it return HTTP 200 with a JSON-RPC error instead. The platform
  may intercept an `Authorization` header before the workflow runs; test the real key as Bearer,
  and fall back to `?key=` if it fails.
- **Enums are stored as keys** with labels mapped in the UI; a display id (`STAT-001`) is stored
  beside the auto integer id. Say whether lookups must match by number (`STAT-3` finds `STAT-003`).
- **Dates default to `05/11/2026`.** Give the format in the page spec (`5 Nov 2026`), or you get the
  locale default.
- **Dialogs may become pages.** If it matters, say so; otherwise accept it and record it.
- **The dev address changes.** The Run-view host is per build; share the stable
  `<project>.dev.scramapps.com/<appId>/app/...` form, and change `publicBaseUrl` when publishing.

### 7. Writing style inside the file
- Comments are rules: "required, 1–120 chars", not "should be fairly short".
- Mark the default option of an enum with `<-- default`.
- Put `/** Public. No login. */` or `/** Internal. Login with the X role. */` on every page.
- `// UI:` starts layout and styling notes; everything without it is behaviour.
- Give the 404 wording, the footer text, the date format. Anything you leave out, Scram chooses.
- Keep pure functions tiny, named so a self-test reads naturally.
- Never put real secrets, account ids or customer data in a brief. The file may be shared.
