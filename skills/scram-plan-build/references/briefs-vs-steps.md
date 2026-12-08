# Step files or a TypeScript brief?

Both cut a big build into pieces given to Scram's AI one at a time. Pick by where the request comes
from and what the user wants to keep.

| Use step files (this skill) | Use a staged TypeScript brief |
|---|---|
| Recreating a site or a category app from research (screen specs, a blueprint) | One big request the user describes themselves, with a strict build order (tables, then pages, then integrations) |
| Many screens, each with layout, controls and workflows to spell out | Mostly data, rules and actions: tables, statuses, endpoints, webhooks, self-testable functions |
| The look comes from a design concept, applied screen by screen | The look is one theme (batch 0) plus a few page notes |
| You'll supervise Scram's AI through each step | The user wants one spec file they can keep and re-read, with an AS BUILT record |

Both use the same TypeScript conventions for the precise parts ([references/typescript-spec.md](typescript-spec.md)):
step files keep the explaining parts in plain words around them and are supervised step by step;
a brief is one TypeScript file the user keeps.

A TypeScript brief is pseudo-code that Scram's AI reads very precisely: `interface` = a table,
`enum` = a dropdown, `function` = an action, `Page*` = a page, comments = rules. It's never compiled.
It is sent one **batch** at a time, each with a "Done when" line a person can check, and after each
batch Scram's AI reads back what it built and an `// AS BUILT` block records it.

If you choose a brief: if you have the [`scram-build-well`](../../scram-build-well/SKILL.md) skill, its guide to TypeScript briefs has
the whole method, the exact message for each batch, and the template. The same principles apply
as for step files: batch 0 is the theme (Setup-like), batches follow dependency order, each batch is
small enough to test in one pass, every batch says what's out of scope, and secrets are never written
into the file.

Either way, small requests (a field, a colour, a bug, one small feature) are neither: they go as one
plain message.
