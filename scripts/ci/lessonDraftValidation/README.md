# Nonmaterializing Lesson draft Stage 1/2 validation

This CI diagnostic checks **only changed canonical** `content/<book>/data/lessons/<uuid-last-hex>/<uuid>/draft.ts` on **Ready** PRs, or exactly one specified draft when the operator explicitly invokes manual `fast-gate.yml` with the `lesson_draft` input on a Draft branch. It never runs a source materializer, creates a branch, updates a PR, asks GitHub for tokens, executes any authored TypeScript, or declares an editorial review complete.

The script `check-lesson-draft.mjs` reads **regular tracked blobs at the exact specified HEAD commit**, not a possibly newer merge worktree, limits size and validates UTF-8. It first reads the literal `satisfies` type through TypeScript AST. The compiled trusted Engine reader then parses inert Stage 1 / Stage 2 TypeScript and validates the **correct** Zod schema, including nested Section/ContentBlock contracts. A `CourseWorkflowLessonSeed` is explicitly excluded from Lesson Stage 1/2 proof; it is not a valid standalone Lesson stage. Unknown stages or invalid Stage 1/2 drafts fail closed. Diagnostics include the canonical file path, source line/column and nested Zod issue path. This is technical source validation, **not** materialization eligibility, independent content approval, media/Scene completion, Quest playback, Question/Flashcard bank readiness, or a publishable Lesson.

Commands (from repository root after `npm ci` and trusted Engine `npm run package:build --workspace @svitlo/engine`):

```bash
node scripts/ci/lessonDraftValidation/check-lesson-draft.mjs --changed BASE_SHA HEAD_SHA
node scripts/ci/lessonDraftValidation/check-lesson-draft.mjs --file content/playground/data/lessons/<bucket>/<uuid>/draft.ts --head COMMIT_SHA
node --test scripts/ci/lessonDraftValidation/check-lesson-draft.spec.mjs
```

The Ready FastGate step runs only when a changed Lesson root draft is detected; it first builds the trusted Engine and then uses the existing Reader's Zod validation. For intermediate **Draft** work use the manual FastGate workflow's `lesson_draft` field to request explicit typecheck and parse validation without marking the entity PR Ready. A green ordinary Draft FastGate (no explicit manual dispatch) does **not** typecheck or perform this validator. Bank drafts under `questions/` and `flashcards/` have their **own** distinct schemas/workflows. This standalone validator never replaces final Ready CI, protected required contexts or human editorial stages.
