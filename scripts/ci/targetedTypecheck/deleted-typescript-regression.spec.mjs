/**
 * Regression contract for the Draft TypeScript targeted selector.
 *
 * Incident: #952 generated Lesson sources in commit 56a36b5 and
 * failed TypeScript / targeted run 46292024951 after a legitimate
 * draft.ts deletion. Source generation and the trusted atomic publish
 * both passed; only the changed-path selection failed.
 *
 * Implement the assertions below against the actual selector/CLI.
 * Preserve source diagnostics for surviving added/modified TypeScript
 * files, but do not typecheck or reject paths deleted by Git.
 * A deleted-file-only PR must not trigger broad workspace compilation.
 * Renames are --no-renames in current Git diff: old path is deletion,
 * new path is addition.
 *
 * These are INITIAL test placeholders, NOT passing coverage.
 * Replace every TODO before marking the coding PR Ready.
 */
import test from 'node:test';

test.todo('a deletion-only TypeScript diff has no targeted source diagnostics and succeeds');
test.todo('deleted draft.ts plus generated index.ts checks the generated index.ts');
test.todo('renaming a TypeScript file checks the added destination but not the removed source');
test.todo('a surviving changed file with semantic errors still fails targeted');
test.todo('surviving unowned or tsconfig-excluded sources fail closed');
test.todo('imports of a deleted file from a changed surviving source still report TypeScript diagnostics');
