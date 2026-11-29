# CI workflows, branch policy and agent output

**Status:** mandatory guidance for new work. Actual CI YAML and GitHub rulesets determine implemented behavior. Also follow [GitHub label rules](./github-labels-and-naming.md) and [npm script conventions](./package-scripts.md).

## Branch topology

- `develop` is the integration branch for new development; new standalone and parent Course/Lesson/translation Draft PRs target it. Child PRs target their verified immediate integration parent, including nested Course → Lesson → Question/Flashcard work.
- `main` is production. Only same-repository Ready `develop → main` PRs are allowed by `Production Quality / verify`, including on edited/retargeted PRs. Full validation and owner authorization are required. Deploy a pinned release commit/tag, not arbitrary Draft work.
- Do not mass-retarget in-flight PRs. Their existing base/parent branch relationships and independent review evidence remain valid until individually reconciled.
- **Verified 2026-11-19:** `develop` is already the default branch. Active `Protect develop` and `Protect main` rulesets target literal branches and require pull requests. Preserve historical nested PR ancestry; owner approval is needed for any individual reconciliation.
- Preserve `Blocker TODOs / clean` and `Affected content / build, taxonomy and packaging` protections. Require `TypeScript / workspace` on develop after it is deployed and verified; Ready main promotions require `Production Quality / verify`. Check the actual live ruleset rather than relying on text guidance.

## Validation tiers

| Event                             | TypeScript scope                                                                                                   | Other gates                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Draft PR                          | `TypeScript / targeted`: check changed TypeScript files with workspace compiler settings and imported declarations | Cheap source/security/blocker guards; no distribution or browser suite |
| Ready PR to `develop`             | `TypeScript / workspace`: edited workspaces and consumers of changed public contracts                              | Selected content, generators, hosts and source guards                  |
| Ready PR to an integration parent | `TypeScript / workspace`: directly edited workspaces, preparing compilation prerequisites                          | Relevant Ready checks; no full monorepo check                          |
| Ready `develop → main`            | Reusable `TypeScript / full` inside Production Quality                                                             | Full promotion gate                                                    |
| Manual workflow dispatch          | Each workflow retains its own scope, with exact branch and SHA inputs                                              | No additional implicit scope                                           |
| Push after merge                  | No redundant automatic TypeScript check                                                                            | Other deployment-specific workflows remain independent                 |

The three TypeScript workflows have distinct jobs and stable meanings. Neither targeted nor workspace checking invokes trusted authored-source AST parsing, Zod schemas or materialization. Such validation remains in the authorized materialization boundary. A TypeScript pass cannot certify pedagogical quality or publication readiness.

### Agent PR lifecycle: ordinary coding PRs versus multi-stage entity production

1. **Open Draft:** all Coding Agent PRs start Draft. **Steps 2–5 below apply to ordinary coding/feature/tooling/documentation PRs; see the multi-stage production exception after them.** Cheap source/security/blocker checks provide early feedback while the agent is still committing. Missing Ready-only typecheck, build, test or full-quality checks are **intentionally deferred, not failed** and must never be reported as a blocking CI failure or as a passing suite.
2. **Resume editing:** if an existing PR is Ready and the agent needs to make active commits, convert it to Draft _before_ starting the edit/commit cycle. This avoids repeated expensive Ready CI runs for intermediate commits. Do not convert Ready PRs merely for a read-only status/review task.
3. **Finish and present (ordinary coding PRs only):** after the entire authorized PR scope is genuinely complete, relevant local/focused validation has been attempted, known in-scope corrections are committed, and the PR is fit for owner inspection, **mark the Draft PR Ready for review without requiring a second request**. The `ready_for_review` event initiates the target-specific validation tier even when the SHA is unchanged. A production `main` promotion has the stronger full-quality gate; an integration child gets the applicable targeted Ready suites. Do not demand `main`-tier suites on a child PR.
4. **Triage latest-head Ready checks for completed ordinary PRs:** verify applicable checks and actual outcomes for the _current_ SHA. If actionable failures require commits, return to Draft before repairs; when repairs are done, mark Ready again and inspect the new current-head runs. Pending checks are pending, not a permanent work blocker; report exact pending status without claiming success. A genuine unresolved source failure or missing prerequisite remains a real blocker regardless of PR state.
5. **Never conflate Ready and merge:** Ready hands completed work to the owner for review. It does not grant merge, content approval, Stage 5 materialization, new Lesson Production or permission to bypass protected rules. If the work is unfinished or dependent on unresolved authorization, keep Draft and document the specific blocker, not the intentional absence of Ready suites.

### Multi-stage entity production PR exception

**Course, Lesson, Episode, Assessment, Question Bank and Flashcard Bank PRs stay Draft across authorized editorial stages and reviews**, regardless of whether the last assigned _stage_ was successfully handed off. Each stage records its actual source/review SHA and coordination status in the same entity PR; other evidence follows the owning Skill. **Lesson Stage 4 is an explicit exception:** only the review-performed fact, source SHA and earned completion checkbox belong in the PR; scores, findings, corrections and verdict stay in chat. Stage completion never triggers Ready. **All six trusted materialization commands require a Draft entity PR and separate explicit owner authorization**; trusted static source reading, stage-correct Zod, source/HEAD pinning, actor permission and create-only publication remain unchanged. A materialization commit still leaves the PR Draft: unfinished resources, media/Scenes, bank integration, translations, independent reviews and human QA keep the entity nonfinal.

| Entity production PR phase                                                                                                 | PR state  | Technical evidence                                                                              |
| -------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| Stage 1/2/3 authoring and independent reviews                                                                              | **Draft** | SHA-pinned stage-correct source review; optional explicit targeted nonmaterializing diagnostics |
| Separately authorized trusted source materialization (entity-specific stage)                                               | **Draft** | Exact source/branch/actor gates; static reader + final-stage Zod; sealed safe write             |
| Later resources, Scenes, banks, languages, QA or other required stages incomplete                                          | **Draft** | Only actually executed scoped checks and resolved deliverables; record deferred work            |
| All stages applicable to **that entity**, required assets and dependencies, independent reviews and human QA completed/N/A | **Ready** | Latest-head full-for-target Ready checks before owner-authorized merge                          |

**Draft `TypeScript / targeted` is a real but intentionally narrow semantic compiler check.** It selects changed .ts/.tsx/.mts/.cts sources by merge-base diff and checks them in the owning workspace's compiler context, including imported types and ambient declarations. It cannot establish whole-package or consumer integrity: Git-deleted TypeScript paths are not compilation roots, and deletion-only diffs can pass without compiler invocation; surviving unowned or unexpectedly missing nondeleted sources and real diagnostics still fail closed. Under `--no-renames`, the new path of a move is checked and the deleted old path is skipped. Unchanged importers are outside targeted coverage. Ready Workspace and final Production Quality still apply. No TypeScript workflow invokes the Lesson AST Reader, Zod or materializers. Neither a skipped check nor a passed narrow check is proof of broader validation. Full applicable Required contexts and final Ready checks remain compulsory.

**Ordinary coding, feature, infrastructure and documentation PRs are unaffected by this exception:** after fully completing their authorized PR scope, mark Ready automatically and verify current-head CI. No rule extends entity Draft deferral to those PRs.

### Why Draft is a first-class CI mode

Svitlo is AI-native and Git-first: Coding Agents open **Draft PRs** and push
frequent incremental commits while implementing, generating and revising
content or code. During this phase incomplete files, temporary blockers, and
quick successive commits are expected. Rebuilding every dependent package,
installing browsers, packaging native apps and rerunning E2E for each commit
would burn runner minutes, delay actionable feedback and create noisy,
quickly obsolete CI results. Draft means **work in progress**, not a release
candidate and not permission to merge unchecked code.

Draft and target branch are independent dimensions. Draft PRs automatically run `TypeScript / targeted` for changed source files; Ready PRs (except main promotions) run `TypeScript / workspace` on their affected package scope. Ready promotion `develop → main` invokes `TypeScript / full` from Production Quality. Ready transitions rerun the applicable workflow even without new commits.

For manual diagnostics, select the exact PR branch/ref in Actions. Targeted and Workspace dispatch require the exact diff base SHA; Workspace also requires the target branch name. Full always checks all workspaces. These are separate workflows, not modes of one FastGate job.

Keep cheap source/security/blocker guards independent from TypeScript. Neither Draft nor Ready typechecking confers editorial approval, materialization eligibility, publication, or merge authorization. If a check is irrelevant, disclose its scope or skip rather than claiming broader success.

**Production Quality is opt-in for agent-initiated runs.** The full suite is intentionally not run automatically on most PRs because it is time-consuming and consumes substantial CI resources. Agents must not manually launch or rerun it (by PR comment, Actions UI, CLI or API) unless the user directly requests Production Quality for the relevant PR or repair cycle. Its absence on a non-release PR is expected, not a blocker. The automatic required gate on Ready `develop → main` promotions is unchanged.

### Repairing a failed production promotion

When the Ready `develop → main` PR fails `Production Quality / verify`, a green
TypeScript / workspace on a separate fix PR is **not** evidence that the full release gate is
fixed. Keep the existing protections and automatic CI triggers unchanged:

1. Create a temporary, normally named fix branch from the **current `develop`
   HEAD** and a Draft PR from that branch to `develop`. No special branch-name
   prefix is required. Preserve the release promotion PR `develop → main`.
2. Commit repairs on the fix branch. **Only if the user explicitly requests Production Quality for this PR or repair cycle**, post
   `/production-quality` as an exact comment on the fix PR after the authorized candidate fix. Otherwise report that full validation has not been requested or run; do not initiate it independently. The
   default-branch `production-quality-command.yml` workflow resolves the open
   same-repository PR and dispatches the **existing full**
   `production-quality.yml` on that PR's head branch. This uses the existing
   PR-comment permission pattern and GitHub Actions `GITHUB_TOKEN`; an agent
   with PR-comment access does not need a local `gh` CLI or new credential.
   The command is available after the command workflow reaches `develop`.

   The Actions UI or CLI remains an equivalent manual option:

   ```sh
   gh workflow run production-quality.yml --ref <fix-branch>
   gh run list --workflow production-quality.yml --branch <fix-branch> --event workflow_dispatch --limit 5
   gh run view <run-id> --log-failed
   ```

   Find the `workflow_dispatch` run launched for the fix, wait for completion
   and verify its `head_sha` matches the **latest** fix branch commit. Require
   all production jobs and the final `Production Quality / verify` aggregate
   to succeed; a prior successful run becomes obsolete after a new push.
   Link the exact run and tested SHA in the fix PR so the next agent can
   reproduce the evidence.

3. Manual `workflow_dispatch` tests the selected branch HEAD, **not** the PR
   merge commit or the eventual `develop → main` merge result. It does not
   satisfy or replace required PR checks; source authorization applies to
   production _PR_ events, not manual diagnostics. After full manual success,
   follow the ordinary Draft → Ready and owner-approved PR merge workflow into
   `develop`. Finally require the real promotion PR's latest
   `Production Quality / verify` check to pass before merging into `main`.

The workflow must exist on the repository default branch before GitHub can
dispatch it manually. Do not create a new ruleset, bypass branch protection,
retarget the production PR or modify release-gate coverage to work around a
failing build.

### Validation on Ready

`TypeScript / workspace` checks changed packages plus public-contract consumers on a Ready PR to `develop`; integration-parent Ready PRs check their directly changed workspaces. Global manifest, lockfile and root tsconfig edits conservatively check all eligible workspaces, even for nested Ready PRs. Build prerequisites are prepared before bounded parallel compilation, with mutating host hooks serialized. See `scripts/ci/workspaceTypecheck/` and its tests.

`TypeScript / targeted` checks only changed source files and their imported type graph, not other authors' Lessons. `TypeScript / full` invokes the canonical root `npm run code:check:types` as a reusable workflow in Production Quality. All three are ordinary TypeScript compiler checks, not Zod or materializer execution.

The GitHub PR triggers include `edited` and `ready_for_review` so a branch retarget or status change is not masked by stale evidence. Only Production Quality has the existing prior-success reuse guard; current-head checks and exact validation scopes must be inspected. Never equate a skipped Ready check with prior passing evidence.

**Ruleset transition:** `Protect develop` previously required `FastGate / verify`. As of 2026-11-29 the owner removed that obsolete required context. Once the new Ready job is available and verified, require `TypeScript / workspace` through GitHub's required status checks; do not disable the remaining protected contexts.

The separate `/engine-coverage` PR comment invokes optional, diagnostic-only
Engine coverage; TypeScript jobs never invoke coverage automatically. Content Build plans scope before
npm install: Draft defers distribution builds, Ready `develop` selects impacted
textbooks, and Ready `main` or manual dispatch builds all. With zero selected
textbooks, avoid `npm ci` while emitting the same stable required status.
Do not rerun the full Engine suite during an unrelated Biology build.

## Turborepo package and lint orchestration

Root `package:build` and `code:lint:check` use local, pinned Turborepo OSS
over the real npm workspace graph. `scripts/ci/turboTaskGraph/verify-graph.mjs`
checks the installed Turbo dry-run for complete eligible task coverage,
development-dependency build edges and no missing, duplicate or cyclic tasks.
Source-policy tests run before dependency installation; the production
package worker verifies the real graph after `npm ci` and before building.

Turbo package/lint tasks disable both local and remote caching, run with
bounded concurrency, and retain the inherited npm/CI environment. The
standalone packages worker no longer initializes a build-reuse state.
All other workers that need job-local SHA-verified repeat-build protection
retain their helper. Workspace TypeScript impacted/public-contract selection, exhaustive
TypeScript checks, npm pre-hooks, root tests, selected components, host
builds, Docker-isolated generator/materialization, content publication,
E2E/Chromium and protected `verify` aggregation remain independent. Do
not assume full CI parity or speedup without matched head-pinned runs.
See the [Production Quality runbook](../../scripts/ci/productionQuality/README.md)
for verification and rollback.

## Parallel production validation and package-build reuse

Ready `develop → main` promotions execute the full existing coverage in
**parallel jobs**, not as one serial, ten-minute-plus worker. Source provenance
is checked before any installation. Independent repository integrity, root
TypeScript, root tests, additional Web/Playground component suites, lint,
full distributable package builds and public-artifact validation run on their
own runners. Every application that declares `app:build` is discovered
dynamically from its manifest and built in a separate job, with its declared
`test:e2e` and `test:integration` in the **same runner after the build**.
An application E2E capability without an app build fails discovery. The
root `npm test` already covers UI Kit and Math components, so the additional
component worker deliberately tests only Web and Playground.

A stable, branch-protected `Production Quality / verify` aggregation job
depends on **every** source, package, typecheck, test, lint and application
result. It runs with `always()` on Ready/manual releases; missing, failed,
cancelled or skipped jobs cannot yield success. Draft PRs do not appear fully
validated. The app matrix disables GitHub Actions fail-fast to retain
independent failures. All expensive checks remain required for release,
although their completion order is no longer sequential.

Within the root TypeScript worker, dependency builds remain sequential and
SHA-verified before bounded concurrent workspace typechecks; Web and Mobile
checks stay sequential because their pre-hooks can rewrite shared dist.
Production TypeScript checks use `SVITLO_TYPECHECK_PARALLELISM=4` by default
(range 1–8), while Workspace TypeScript retains its scoped parallelism setting.

Each runner installs its own pinned dependencies and prepares only the
required local build outputs. The package worker uses Turbo without a reuse
state; in the other applicable jobs `SVITLO_CI_PACKAGE_BUILD_STATE` remains
**strictly local to a job**. The root workspace aggregator, Engine/adapter
test hooks and Web/Mobile/Desktop content preparation use
`scripts/ci/packageBuildReuse/package-build-reuse.mjs` to reuse builds within
that one runner. A reuse requires clean source, unchanged dependency
generations and exact SHA-256 matches of every `dist/` file. Missing,
modified or invalid output causes a real rebuild. Never share the state,
`dist/` or runner caches between jobs to claim a checked build.

Parallel jobs reduce critical-path latency and expose errors earlier but
can increase billed runner minutes due to separate installs and builds.
Do **not** claim a specific speed improvement until comparing fully
successful Ready production runs; compare wall-clock, sum of runner time,
build request/build/reuse counts and useful log volume. The full textbook
publication/portability matrix remains independently verified by the required
Affected Content status. Implementation details and validation commands:
[scripts/ci/productionQuality/README.md](../../scripts/ci/productionQuality/README.md).

**Diagnostic report transport:** `/agent-artifacts generate`, `/get lesson`, `/engine-coverage` and `/repo-audit` upload one-day Actions artifacts; no report publisher commits to PR branches. See [Agent CI reports](../docs/architecture/agent-ci-artifacts.md). The obsolete `Agent CI Artifacts / clean` workflow is deleted. Remove that required context from branch rulesets before merging, while preserving all other required checks.

## Quiet logs and agents

- For direct, human-readable `node --test` invocations on CI, prefer Node's native `--test-reporter=dot`: successful tests have compact output, but failures still include failing test names, causes and nonzero status. Do **not** set a global reporter through `NODE_OPTIONS`, change test selection or force this mode on protocol/output-producing tests. This affects selected verify, policy, generator and coverage-report unit-test steps, not every script run by npm.
- The log optimization audit for all workflows and its source-SHA-pinned baseline are in [CI log output optimization](../docs/architecture/ci-log-output-optimization.md). Runner, checkout, setup and third-party Action output can dominate success logs even when application commands are quiet; no fixed per-job log-size limit or token-saving claim is justified by this work. Before/after measurements must match comparable scope, and agent-fetched excerpts must be measured separately from complete server logs.

- Prefer `node scripts/ci/quietRun/quiet-run.mjs -- <command> [args...]` for installs, tests, builds and typechecks. Success prints status and duration, failure preserves the nonzero exit and bounded useful diagnostics; `SVITLO_CI_VERBOSE=1` enables full output on an intentional rerun.
- Never wrap a command whose stdout is consumed by another process or by GitHub, including structured JSON, workflow-command output, a shell pipeline, GitHub API/token operations and source generation. Preserve `GITHUB_OUTPUT`, error annotations and all security checks. Do not upload potentially sensitive full successful logs.
- Agents follow the **latest-head failure-triage procedure** below rather than fetching full successful or multi-job logs. Check status/step summaries first, then bounded relevant diagnostics. See [Quiet CI command execution](../../scripts/ci/quietRun/README.md) for output and safety exceptions.
- On-demand comment jobs (`/course`, `/lesson`, `/questions`, `/flashcards`, `/agent-artifacts`, `/get lesson`, `/engine-coverage`, `/repo-audit`) must use **trusted default-branch code** and pinned PR source, preserving actor authorization, source SHA and staged artifact verification. Quiet output must not modify this trust boundary.
- PR Auto-format **fixes** changed files on Ready PRs targeting `develop`, using an App-authenticated commit to the unprotected PR source branch and a read-only `workflow_dispatch` recheck. It does **not** run on `develop → main` release promotions: no automation may push formatting commits directly to protected `develop` or `main`. Manual formatting checks remain available. Prettier `--log-level warn` removes per-file success chatter while preserving errors.

## Agent CI failure triage (low-token default)

Use this sequence for PR diagnosis: **latest-head required check → failing job → failing step → bounded diagnostic**. A green historical run or an optional check is not evidence that the current PR can merge.

1. **Establish the live target.** Read the PR number, base branch, **current head SHA**, and Draft/Ready state. Query the target branch's actual required contexts/ruleset and the check runs/statuses for that SHA (not just the PR's overall check badge). Record each required context's `queued`, `in_progress`, `completed` conclusion, missing/not-reported state and associated URL. Draft and Ready can emit different workflows; do not mistake a deliberately absent Ready-only check on Draft for a successful production gate. On a Draft PR inspect `TypeScript / targeted`; on a Ready PR to `develop` or an integration parent inspect `TypeScript / workspace`. On Ready `main`, verify the authoritative `Production Quality / verify` and its reusable TypeScript / full step. See [branch policy](#branch-topology) for current conventions; confirm live rulesets before claiming a check is required.
2. **Separate current from obsolete runs.** Match a workflow/check's source head SHA and latest attempt to the PR snapshot. A superseded run, old merge ref or cancelled run is **not** a current-head pass. Distinguish cancellation due to supersession from a current-head cancellation or unresolved block; inspect the corresponding workflow run status/reason before deciding whether a retry is useful. If the PR head changes during diagnosis, re-snapshot before drawing conclusions.
3. **Select only actionable failures.** From required checks, prioritize `failure`, `timed_out`, `action_required`, cancelled/blocked or unexpectedly missing contexts; distinguish genuinely failing jobs from skipped jobs or unfinished dependencies. Optional checks may be relevant to the defect but must be labeled **optional**. Do not infer readiness from successful jobs while a required context is pending or absent.
4. **Narrow before reading logs.** For the affected workflow, obtain its job list, then fetch **step names, conclusions and durations** for the relevant failing job. Inspect its failing step and job summary/error annotations first. Look for `::error`, `[error]`, `error TS...`, `Error:`, `FAIL`, `not ok`, `fatal:`, and nearby `PASS`/failure markers. Retrieve only a bounded excerpt of the **specific failed job** (e.g. up to 50 relevant lines or ~12 KB), including enough surrounding context to identify the first cause rather than downstream cascade failures. If the API only supplies a whole log, filter/redact it **before** adding it to agent context; never paste full multi-job logs into the prompt.
5. **Escalate only when evidence is insufficient.** Fetch a successful job's log only to resolve a concrete dependency or contradicted outcome, and name that reason. Prefer step duration/status and compact summary over logs. Retry the **individual job/check**, not the whole suite, only when current-head cancellation, transient failure or missing evidence warrants it. For a supported **manual diagnostic dispatch or controlled local reproduction**, opt in with `SVITLO_CI_VERBOSE=1`; ordinary GitHub "Re-run jobs" does **not** let agents inject a new environment variable into an existing workflow. Preserve process exit codes, GitHub annotations, security/trust boundaries and authorization; redact secrets before sharing excerpts. Quiet output is not a secret scrubber.
6. **Report auditable evidence.** State the PR/base/state and inspected head SHA; required vs optional check name and conclusion; workflow/job/step links; decisive bounded error excerpt; whether a run was cancelled/superseded; exactly which reruns or local checks actually executed; and what remains unverified. No quantified token or runner-minute savings without a measured comparable before/after retrieval.

This is a **diagnostic retrieval policy**, not a change to workflow triggers, required checks, test coverage, `quietRun` behavior or the production release trust boundary. Studio documentation defines stable procedures and decisions; GitHub is the sole source for individual PR lifecycle state, latest commit SHA and check results. Do not mirror live PR status in Studio files.

## Educational labels and TODO blockers

- `work: course` is matched from authored `content/**/data/courses/**`. Lesson-owned typed index/methodology/sections earns `work: lesson`; existing historical YAML edits also retain that label for provenance review. `questions/**` and `flashcards/**` match their respective bank labels; legacy `questions.yaml` and `flashcards.yaml` paths remain in the labeler only to classify changes to historical files, not to support new YAML authoring. Bank-only changes must not receive Lesson label solely from path ancestry. Engine tooling changes do not imply an educational authoring label.
- `Blocker TODOs / clean` always runs on PR events. Draft PRs changing Course/Lesson/bank sources report newly introduced blockers as warnings without failing; Ready PRs to develop or intermediate integration branches reject blockers in all source files changed by the PR (including inherited comments); Ready main promotion scans **all supported tracked source** including inherited TODOs. This guard deliberately does not parse Markdown.
- On protected targets, a required GitHub status check (not a label) enforces the no-blocker rule. Intermediate integration branches are intentionally unprotected: a failed child PR check is diagnostic feedback, **not** a GitHub-enforced merge block.

## Verification

Run actual validation before merging: `node --test scripts/ci/quietRun/quiet-run.spec.mjs`, `node --test scripts/ci/workspaceTypecheck/workspace-typecheck.spec.mjs scripts/ci/workspaceTypecheck/public-contract-impact.spec.mjs scripts/ci/targetedTypecheck/targeted-typecheck.spec.mjs scripts/ci/prDiff/changed-files.spec.mjs scripts/ci/releaseSource/check-release-source.spec.mjs`, `node --test scripts/ci/checkBlockerTodos/check-blocker-todos.spec.mjs`, `node --test scripts/ci/buildChangedContent/*.spec.mjs`, `node .github/scripts/verify-labels.cjs`, `npm run repo:check:packages`, and any affected workflow tests. Exercise zero-content Draft, changed-content Ready, authored-blocker child, and production-promotion cases; compare billed minutes, wall time and agent-visible log volume. These commands are instructions, **not claims of passing checks**.

The default branch is now `develop`; the two active protection rulesets target their literal branches. Comment-triggered workflows use code deployed to the current default branch.

Dedicated EducationStandard catalog/reference GitHub workflows are removed. UI Kit `test:logic` runs typechecking, authored-definition and generated-JSON regressions discovered under `scripts/` and `data/`; TypeScript checks do not run generator tests. The on-demand `/agent-artifacts generate education-standards` functionality remains available.

**Historical branch-protection audit (2026-11-19):** GitHub had `develop` as default, with `Protect main` and `Protect develop` rulesets requiring pull requests. At that time both required the now-deleted `Agent CI Artifacts / clean` check alongside Affected content and Blocker TODOs. `main` also required `Production Quality / verify`, and `develop` required `FastGate / verify`. **This is a historical snapshot, not the current ruleset state.** Deleting workflow YAML does not alter GitHub rulesets; the owner must remove the obsolete required context before any merge that would otherwise wait for it. Verify current rulesets directly.

## Production and nested-PR enforcement follow-ups

- Required `Affected content / build, taxonomy and packaging` runs the full
  selected-content workload across at most three deterministic shards on every Ready
  main PR. Each shard installs dependencies once and preserves independent
  publication and tarball portability checks for every eligible textbook. The
  three-shard cap was approved in PR #925 after three same-SHA full-content
  comparisons: median shard runner time fell by about 25%, while median shard
  wall time increased by six seconds. This tradeoff applies only to the Content
  Build matrix; it does not authorize slower CI jobs elsewhere. Production Quality does **not**
  rerun those publication/portability suites; it retains full TypeScript, root
  tests, app builds, package artifacts and Chromium E2E coverage.
- TypeScript / workspace determines changed files from the merge-base, compares the public
  declaration surface of re-exported modules and propagates affected workspace
  typechecks through real dependencies, including transitive consumers.
  Private implementation-only edits remain scoped. Root manifest and lockfile
  edits conservatively check all eligible TypeScript workspaces even for
  nested Ready PRs using `--changed-only`.
- **Owner decision:** do **not** introduce Rulesets for intermediate `integration/*`,
  historical `integration-branch`, or `agent/*` branches. Their failed checks
  remain visible to reviewers and agents but do not prevent a GitHub merge.
  Authorized materialization GitHub App commits may continue directly to
  unprotected integration branches under the existing trusted-workflow checks;
  no new bypass is needed or permitted for protected `develop` and `main`.
  Historical integration branches and PR ancestry are left unchanged for
  eventual owner-managed cleanup.
- Historical Course PR #653 targets `integration-branch`, while the trusted
  Course materialization gate requires the current repository default branch
  (`develop`). Preserve this legacy mismatch as-is; the owner will retire old
  integration branches later. Do not alter the gate, retarget historical PRs
  or migrate their ancestry as part of CI optimization.
- Required context provisioning, live Ready promotion/failure injection and
  comparable before/after runner-minute benchmarks remain operational owner
  handoffs, not claims established by committed workflow YAML.
