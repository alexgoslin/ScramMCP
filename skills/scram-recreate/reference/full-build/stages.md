# The stages: what each needs, produces, and when it's done

A checklist for the [full build](../../guides/full-build.md). The method for each stage is in its
guide; this page is for keeping track. Files are in the [run folder](run-folder.md).

| Stage | Needs | Produces | Done when |
|---|---|---|---|
| 1. Start ([Questions](../../guides/questions.md)) | The user's request | `run.md` → "The user's instructions", with address fragments to avoid | The user answered, or said "go" for the defaults |
| 2a. Research a site ([Learning from a site](../../guides/scout-a-site.md)) | The instructions | `knowledge.md`, `best-of.md`, `specs/` (one screen spec per kind of screen, plus `00-site.md`), `open-questions.md`, the scope in `run.md` | Every core feature is covered by a spec, each finding honest about how it's known |
| 2b. Research a kind of app ([Researching a kind of app](../../guides/research-a-category.md)) | The instructions | `specs/`, `digests/`, the design answers, `tribunal.md`, `blueprint.md` | The user has seen the blueprint's vision and decisions and corrected anything |
| 3. Decisions ([Questions](../../guides/questions.md)) | The research, `open-questions.md`, the instructions | `questions.md`; "Decisions" in `run.md` | Answered (anything skipped takes the recommendation) |
| 4. Briefing and design ([Questions](../../guides/questions.md), [Design](../../guides/design.md)) | The research, the decisions | `briefing.md`, `design-concept.md` | The user said go, or corrected the briefing and you applied it |
| 5. Plan ([Planning the build](../../guides/plan-the-build.md)) | Specs or blueprint, decisions, design concept, what Scram can build | `steps/manifest.md`, `steps/step-<nn>-<slug>.md` | Every core feature is in a step, every step stands alone, the last step is the final check |
| 6. Set up Scram ([Using Scram's editor](../../guides/use-scram.md)) | The app's name | The project's editor address in `run.md` | The page view shows the AI chat and the running app, in Run mode |
| 7. Build ([Guiding the build](../../guides/supervise-the-build.md)) | The steps, the project | Each step's "As built", `build-log.md`, `known-limits.md` | Every step accepted: its "Done when" checked by you, nothing failing, nothing important untested |
| 8. Review ([Reviewing the app](../../guides/review-the-app.md)) | The built app, the design concept, the best-of list | `review.md` | A pass finds nothing to fix, or three passes are done |
| 9. Finish ([the closing summary](start-and-finish.md)) | Everything above | The summary for the user | The user knows what was built and what's left for them |
