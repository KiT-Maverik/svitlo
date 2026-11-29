# Draft / Ready CI policy checks

Draft PRs now run **TypeScript / targeted** on changed TypeScript files; Ready PRs run **TypeScript / workspace** on affected packages, and Production Quality calls the independent reusable **TypeScript / full** workflow. Each workflow has one stable compiler scope; AST Reader, Zod and trusted source materialization are not part of any TypeScript CI job.

This directory's `draft-ci-policy.spec.mjs` checks event routing, job responsibilities, required content/source guards, and the absence of the retired FastGate mixed modes. The policy tests execute under the existing Engine generators CI source-policy job without invoking compilation themselves. Content build impact is tested separately.

Commands:

```bash
node --test scripts/ci/draftCiPolicy/draft-ci-policy.spec.mjs scripts/ci/draftCiPolicy/entity-production-lifecycle.spec.mjs
node --test scripts/ci/targetedTypecheck/targeted-typecheck.spec.mjs
node --test scripts/ci/workspaceTypecheck/*.spec.mjs
```

GitHub Actions manual workflow dispatch requires that the workflow already exist on the default branch. To diagnose an unfinished Draft, use the matching TypeScript workflow on the exact PR branch with the right base commit SHA. The full workflow has no automatic post-merge develop trigger. Never bypass protected required contexts or substitute a skipped result for a real check.
