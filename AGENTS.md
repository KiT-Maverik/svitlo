<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Studio: required repository guidance discovery

Before starting **any repository task** (planning, implementation, content authoring,
translation, review, or GitHub maintenance), inspect [`studio/`](studio/) to identify
the instructions and resources relevant to that task. **Do not assume that
`studio/` files are automatically loaded** simply because this `AGENTS.md` is read.

1. Explore the relevant directories below and start with their `README.md`
   indexes where available.
2. **Read the applicable rules, persona(s), skill/workflow instructions, and
   referenced architecture or entity documentation before acting.** Select
   resources by the task's scope; do not blindly load every Studio document.
3. Follow those instructions throughout the task, including validation and
   GitHub operations. Revisit the resource selection if the scope changes.
4. Check the current code, contracts, and tests rather than treating plans,
   proposals, or backlog entries as already-implemented behavior. Surface
   unclear or conflicting guidance instead of silently guessing.

### Studio resource map

- [`studio/rules/`](studio/rules/) — repository and GitHub workflow rules.
  Follow the [GitHub labels and naming policy](studio/rules/github-labels-and-naming.md)
  for Issues, PRs, and branches, and the [npm package script naming convention](studio/rules/package-scripts.md)
  when creating or changing package scripts, build tooling, or CI invocations. Read [CI workflow and branch policy](studio/rules/ci-workflow.md) before changing CI or choosing a new PR target.
- [`studio/personas/`](studio/personas/) — role-specific responsibilities
  and review criteria (coding agent, development reviewer, QA reviewer,
  methodologist, screenwriter, technical translator). Choose the persona(s)
  that match the assignment.
- [`studio/skills/`](studio/skills/) — task-specific procedures and workflows,
  including [lesson creation](studio/skills/lesson-workflow/),
  [skill taxonomy](studio/skills/skill-taxonomy-workflow/), and
  [translation/review](studio/skills/translation-workflow/). Read the relevant
  workflow instructions, not just the filenames.
- [`studio/docs/`](studio/docs/) — architectural principles, entity specifications,
  and development/quality reference documents. Start from the
  [architecture index](studio/docs/architecture/README.md) when the task
  touches system design, content, localization, or runtime behavior.
- [`studio/To Do/`](studio/To%20Do/README.md) — proposed product features,
  open questions, and future work; **not** proof of approved scope or existing
  functionality.
- [Other documents at the root of `studio/`](studio/) — background,
  proposals, and generator requirements. Consult them when directly relevant
  to the task.

## Script workflow instructions

Permanent scripts live in named workflow directories, both under the repository-wide
[`scripts/`](scripts/README.md) (read its scoped [`AGENTS.md`](scripts/AGENTS.md)) and inside owning packages (for example,
[`shared/engine/scripts/`](shared/engine/scripts/README.md)).
**Before changing any script, generator, typed production contract or its callers, open the
relevant named directory and read the actual entrypoint JSDoc, any local README
and its adjacent tests.** An entrypoint's stated purpose and non-goals take
precedence over assumptions based on names or historical workflows.

For Engine typed source materializers and publication generators, read the scoped
[`shared/engine/scripts/AGENTS.md`](shared/engine/scripts/AGENTS.md) and
[`shared/engine/generators/AGENTS.md`](shared/engine/generators/AGENTS.md).
Typed source emission, trusted Git transactions, and completed Props publishing are
separate workflows. Historical YAML files are provenance, not executable new authoring input.

**Declarative editorial source target (#857):** Author-edited Course, Lesson, Episode, Question Bank, Flashcard Bank and Assessment `draft.ts` files become one inert `export default { ... } satisfies StageType` object with type-only imports. The trusted shared Draft Reader parses the exact reviewed Git blob without executing it; final-stage Zod and the concrete materializer run only in trusted code. Never use a direct `materializeX()` call, value-imported Configurator, executable override, Jiti or a second source representation in new declarative draft examples. This is not proof of default-branch deployment: inspect the current runner and [architecture/runbooks](studio/docs/architecture/typed-production-materialization.md) before invoking. Generated completed Configurator `index.ts` remains executable Build code.

## Repository-wide GitHub rules

Before creating or updating GitHub Issues, pull requests, or branches, read and follow [GitHub labels and naming conventions](studio/rules/github-labels-and-naming.md). Use [the canonical label catalog](.github/labels.json) for exact names. Apply appropriate labels to Issues and PRs in GitHub, rather than only describing them in text. Keep entity names short, specific, and free of category information already carried by labels. Preserve any workflow-required branch identifiers.

## Entity-owned translation and independent review

For new **Course, Episode, Lesson, Questions, Flashcards and Assessment** localization, the **existing entity-owned PR and branch** are the sole translation and independent linguistic-review workspace and stage tracker. Follow that entity's current workflow, [Technical Translation](studio/skills/translation-workflow/technical-translation.skill.md) and [Review Translation](studio/skills/translation-workflow/review-translation.skill.md). Do **not** create a translation integration PR, translator/reviewer subtask PR or branch, or a new Translation Production Issue. An independent reviewer uses a **different agent/chat context**, source-SHA-pinned and scope-verified one-day Actions references, and the **same entity PR** for findings and specifically authorized localized corrections. Review approval is not inferred from a generated report; Ready requires completed authorized work and applicable technical checks; merge remains owner-authorized and subject to required checks. All six trusted materializers require explicit authorized invocation and valid pinned typed source, not machine-parsed editorial status, PR descriptions, checklists or review verdicts. Independent editorial review remains part of the entity workflows.

For **separate, non-entity localization campaigns** (such as explicitly authorized taxonomy/UI Kit batches), [Manage Translation Production](studio/skills/translation-workflow/manage-translation-production.skill.md) may coordinate a Draft integration PR with nonoverlapping translator/reviewer subtasks. Its separate-PR topology does **not** override the six entity workflows. Preserve prior Issue/PR campaigns, assignments, evidence and owner permissions under [legacy Issue recovery](studio/skills/translation-workflow/legacy-production-issues.md); do not migrate or close them implicitly. The source-derived Markdown/manifest arrives via the exact successful one-day Actions ZIP, never via committed report files.

## Draft / Ready handoff for all agents

Open every agent PR in Draft. **Ordinary coding, feature, infrastructure and documentation PRs** return to Draft during active edits and automatically become **Ready for review when their entire authorized PR scope is complete**; inspect real latest-head Ready checks. Ready never authorizes merge.

**Exception — six multi-stage entity production PRs:** Course, Lesson, Episode, Assessment, Question Bank and Flashcard Bank each stay **Draft between individually authorized stages, during independent review, before and after trusted materialization, and while any required content, assets, bank integration, locales or human QA remain incomplete**. A completed _stage_ is a committed, SHA-pinned handoff and PR-checklist update, **not** a Ready transition. Only after the **entire applicable entity workflow** is independently completed (or justified N/A), blockers and required resources resolved, and the PR is truly suitable for final owner review should it transition to Ready. Materialization is itself one authorized stage and requires the entity PR to remain Draft; it never makes the PR Ready or publishable. Never infer Stage approval or authorization from PR state. Draft `TypeScript / targeted` performs semantic checks of changed TypeScript files in their owning compiler context, but does **not** perform Zod validation, materialization or a whole-workspace check; preserve all applicable Ready checks before merge. Do not apply this exception to ordinary coding PRs. See [CI workflow policy](studio/rules/ci-workflow.md) and [GitHub labels policy](studio/rules/github-labels-and-naming.md).

## Lesson production Draft PR handoff

For any authorized Lesson production read [Create Lesson Flow](studio/skills/lesson-workflow/create-lesson-flow.skill.md) first. Reuse the exact Lesson UUID, existing Draft Lesson PR and parent Course integration branch when present; otherwise create one Draft Lesson PR for one genuinely new Lesson. Its description is the sole stage/review coordinator; authored data remains in Git. **No new mandatory Lesson Production Issue** is required. Preserve and reconcile historical Issues via [Manage Lesson Production](studio/skills/lesson-workflow/manage-lesson-production.skill.md); do not destroy historical reviews. For new translation work, use the Draft PR protocol; old translation Issues remain recoverable without forced migration.

For Lesson **Stage 6**, first check whether [Lesson PR-command materialization](scripts/ci/lessonMaterialization/README.md) has been deployed to the default branch; its exact `/lesson materialize` command on an existing Draft Lesson PR is a source-preserving handoff from a valid pinned Stage 2 object, not Lesson completion. It does not parse editorial PR prose, review evidence or Course ancestry. Never claim success from posting a comment without verifying the Actions run and generated commit.

## Run-scoped agent CI reports

For translation reference Markdown, Lesson lookup, Engine coverage and Git audit, use the [Actions artifact protocol](studio/docs/architecture/agent-ci-artifacts.md). Resolve the actual successful workflow run, download its one-day ZIP and verify run/PR/source-SHA/scope and hashes before trusting any report. Diagnostic workflows never commit report files to PR branches. The obsolete standalone clean guard was deleted. Historical tracked reports still require explicit source deletion, and any protected-branch ruleset requiring the deleted check must be updated before merging. Lesson/Course/Episode/Assessment/bank source-materialization commands remain separate and may legitimately commit authorized authored source.

## Episode production

For separately authorized Course-owned narrative work, read [Create Episode Flow](studio/skills/episode-workflow/create-episode-flow.skill.md). Reuse the verified Episode UUID, owning Course placement and existing Episode PR. Human Media Generation (Stage 9) and QA (Stage 10) must never be completed by an agent or inferred from CI. Verify the Episode trusted materialization entrypoint is implemented and deployed before attempting it.
