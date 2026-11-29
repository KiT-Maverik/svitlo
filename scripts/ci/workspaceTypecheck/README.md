# Workspace TypeScript check

Ready PRs typecheck the directly edited workspaces; changes to public contracts may also select downstream consumers when targeting develop. Nested PRs check their directly changed packages and build necessary compilation prerequisites. The checker uses the merge-base changed-file helper.

Usage: node scripts/ci/workspaceTypecheck/workspace-typecheck.mjs BASE_SHA HEAD_SHA [--changed-only].

This is whole-workspace TypeScript verification, not changed-file diagnostics, exhaustive root TypeScript, AST parsing, Zod, or materialization. The full check belongs to the reusable typescript-full.yml workflow and Production Quality.
