# Targeted TypeScript checks

A Draft PR check reads the merge-base diff through the existing scripts/ci/prDiff/changed-files.mjs. The target list contains only changed .ts, .tsx, .mts and .cts files, grouped by their owning workspace. The runner selects every TypeScript project listed by the workspace's canonical `code:check:types` script (including UI Kit data and IndexDB browser projects), uses each project's compiler options and imported type graph, and reports source diagnostics only on the selected files. A changed file excluded from all projects fails closed. Next hosts run their type-generation prerequisites before checking selected source.

Run: node scripts/ci/targetedTypecheck/targeted-typecheck.mjs BASE_SHA HEAD_SHA. Both arguments must be exact 40-character commit SHAs. An unowned source, missing TypeScript workspace, or deleted source fails closed.

This does not prove whole-package compatibility: public API edits can break unchanged consumers, which are the responsibility of Ready workspace checks. The runner builds necessary compiled workspace dependencies for TypeScript resolution. It does not invoke the Lesson AST Reader, Zod, materializers, or package publication.
