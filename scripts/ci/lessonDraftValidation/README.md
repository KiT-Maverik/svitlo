# Nonmaterializing Lesson draft Stage 1/2 validation

This CI diagnostic checks **only changed canonical** `content/<book>/data/lessons/<uuid-last-hex>/<uuid>/draft.ts` on **Ready** PRs, or exactly one specified draft when the operator explicitly invokes manual `fast-gate.yml` with the `lesson_draft` input on a Draft branch. It never runs a source materializer, creates a branch, updates a PR, asks GitHub for tokens, executes any authored TypeScript, or declares an editorial review complete.

The script `check-lesson-draft.mjs` reads **regular tracked blobs at the exact specified HEAD commit**, not a possibly newer merge worktree, limits size and validates UTF-8. It first reads the literal `satisfies` type through TypeScript AST. The compiled trusted Engine reader then parses inert Stage 1 / Stage 2 TypeScript and validates the **correct** Zod schema, including nested Section/ContentBlock contracts. A `CourseWorkflowLessonSeed` is explicitly excluded from Lesson Stage 1/2 proof; it is not a valid standalone Lesson stage. Unknown stages or invalid Stage 1/2 drafts fail closed. Diagnostics include the canonical file path, source line/column and nested Zod issue path. This is technical source validation, **not** materialization eligibility, independent content approval, media/Scene completion, Quest playback, Question/Flashcard bank readiness, or a publishable Lesson.

Commands (from repository root after `npm ci` and trusted Engine `npm run package:build --workspace @svitlo/engine`):

```bash
node scripts/ci/lessonDraftValidation/check-lesson-draft.mjs --changed BASE_SHA HEAD_SHA
node scripts/ci/lessonDraftValidation/check-lesson-draft.mjs --file content/playground/data/lessons/<bucket>/<uuid>/draft.ts --head COMMIT_SHA
node --test scripts/ci/lessonDraftValidation/check-lesson-draft.spec.mjs
```

The Ready FastGate step runs only when a changed Lesson root draft is detected; it builds the trusted Engine and invokes the safe Reader with the correct Stage 1/2 Zod schema. **The Reader recognizes a literal `satisfies` annotation but never invokes TypeScript's semantic checker**: neither this validator nor its manual `lesson_draft` mode establishes that the authored `draft.ts` typechecks. Building the **trusted Engine** uses its own TypeScript compiler, but does **not** typecheck the selected authored Lesson file.

## Manual FastGate modes on an unfinished Draft Lesson PR

Once this `workflow_dispatch.lesson_draft` input has been **merged into the repository default branch** and is available in GitHub Actions, select **Actions → FastGate → Run workflow**, choose the **actual Draft PR head branch/ref** (not `develop`), then choose one mode:

| Manual `lesson_draft` input | What really executes | What it does **not** prove |
| --- | --- | --- |
| **Canonical Lesson root `draft.ts` path** | Installs pinned dependencies, builds trusted Engine, reads the exact selected branch HEAD's Git blob, checks inert AST syntax and correct **Stage 1 or Stage 2 Zod** (including nested nodes); also executes the existing stub-guard test | **No semantic TypeScript typecheck of the selected Lesson draft or FastGate workspace-wide typecheck** runs (only trusted Engine code is compiled). No authored Code/asset/Scene runtime check, editorial approval, source materialization, or release proof |
| **Empty / omitted** | Runs the existing `run-fast-gate.mjs --all` **configured workspace TypeScript typechecks**, plus the existing stub-guard test | No selected `draft.ts` AST+Zod check; workspace typechecks do **not** guarantee an editorial `draft.ts` is included in a workspace `tsconfig` |

To obtain both kinds of evidence, **invoke these two distinct manual modes separately** on the relevant same-branch revision and inspect their actual logs. A Zod-only green result is **never** TS+Zod proof for the selected authored Lesson, and workspace typechecking cannot replace full nested Zod validation (including dynamic-slug branches). No manual mode moves a production PR from Draft or authorizes materialization. Before deployment to the default branch, the new input is **not** available as a manual Actions control.

An **ordinary Draft PR** check (without an explicit manual dispatch) installs no dependencies and runs **neither** the TypeScript typechecks nor this Reader+Zod validator. On final **Ready** PRs, the ordinary typechecking gate remains unchanged, and a changed canonical Lesson root draft gets the supplemental AST+Zod step. Bank drafts under `questions/` and `flashcards/` have separate schemas/workflows. Neither check replaces final Ready CI, protected required contexts or human editorial stages.
