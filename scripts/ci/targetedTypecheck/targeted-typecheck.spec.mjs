import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  selectChangedTypeScript,
  typecheckChangedFiles,
  workspaceTypeScriptProjects,
  environmentForTargetedWorkspace,
} from './targeted-typecheck.mjs';

const workspaces = [
  { path: 'content/playground', name: '@svitlo/playground', scripts: { 'code:check:types': 'tsc -p tsconfig.json' } },
  { path: 'shared/engine', name: '@svitlo/engine', scripts: { 'code:check:types': 'tsc -p tsconfig.json' } },
];

test('a Draft Lesson source is checked independently of other Lesson files', () => {
  const lesson = 'content/playground/data/lessons/9/a/draft.ts';
  const scope = selectChangedTypeScript([lesson, 'README.md'], workspaces);
  assert.deepEqual(scope.unsupported, []);
  assert.deepEqual(scope.selected.get('@svitlo/playground').files, [lesson]);
  assert.equal(scope.selected.size, 1);
});

test('several changed files in a workspace are grouped without extra roots', () => {
  const changed = ['content/playground/data/lessons/a.ts', 'content/playground/scenes/b.tsx'];
  const scope = selectChangedTypeScript(changed, workspaces);
  assert.deepEqual(scope.selected.get('@svitlo/playground').files, changed);
});

test('unowned source fails closed rather than pretending to have been checked', () => {
  const scope = selectChangedTypeScript(['scripts/ci/custom/check.ts'], workspaces);
  assert.deepEqual(scope.unsupported, ['scripts/ci/custom/check.ts: no owning TypeScript workspace']);
});

test('JS, JSON, workflows and Markdown are not TypeScript roots', () => {
  const scope = selectChangedTypeScript(['scripts/a.mjs', 'content/playground/assets/a.json', 'README.md'], workspaces);
  assert.equal(scope.selected.size, 0);
});

test('semantic check uses workspace tsconfig and ignores unrelated sibling errors', () => {
  const root = mkdtempSync(join(tmpdir(), 'svitlo-targeted-'));
  try {
    const workspace = join(root, 'content/playground');
    mkdirSync(workspace, { recursive: true });
    writeFileSync(
      join(workspace, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: { strict: true, noEmit: true, target: 'ES2022', module: 'ESNext' },
        include: ['**/*.ts'],
      }),
    );
    writeFileSync(join(workspace, 'types.ts'), 'export type Observation = { count: number };\n');
    writeFileSync(
      join(workspace, 'draft.ts'),
      ["import type { Observation } from './types';", 'export const answer: Observation = { count: 1 };'].join('\n'),
    );
    writeFileSync(join(workspace, 'other-lesson.ts'), "const bad: number = 'unrelated';\n");
    const pkg = { path: 'content/playground', name: '@svitlo/playground' };
    assert.doesNotThrow(() => typecheckChangedFiles(pkg, ['content/playground/draft.ts'], root));
    writeFileSync(
      join(workspace, 'draft.ts'),
      ["import type { Observation } from './types';", "export const answer: Observation = { count: 'wrong' };"].join(
        '\n',
      ),
    );
    assert.throws(
      () => typecheckChangedFiles(pkg, ['content/playground/draft.ts'], root),
      /Type 'string' is not assignable to type 'number'/,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('multi-project workspaces typecheck changed sources under all owning configs', () => {
  const root = mkdtempSync(join(tmpdir(), 'svitlo-targeted-multi-'));
  try {
    const workspace = join(root, 'shared/ui-kit');
    mkdirSync(workspace, { recursive: true });
    writeFileSync(
      join(workspace, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: { strict: true, noEmit: true, target: 'ES2022' },
        include: ['main.ts'],
      }),
    );
    writeFileSync(
      join(workspace, 'tsconfig.data.json'),
      JSON.stringify({
        compilerOptions: { strict: true, noEmit: true, target: 'ES2022' },
        include: ['data.ts'],
      }),
    );
    writeFileSync(join(workspace, 'main.ts'), "const invalid: number = 'unrelated';\n");
    writeFileSync(join(workspace, 'data.ts'), 'export const value: number = 42;\n');
    writeFileSync(join(workspace, 'excluded.ts'), 'export const ignored = 1;\n');
    const pkg = {
      path: 'shared/ui-kit',
      name: '@svitlo/ui-kit',
      scripts: { 'code:check:types': 'tsc -p tsconfig.json --noEmit && tsc -p tsconfig.data.json --noEmit' },
    };
    assert.deepEqual(workspaceTypeScriptProjects(pkg), ['tsconfig.json', 'tsconfig.data.json']);
    assert.doesNotThrow(() => typecheckChangedFiles(pkg, ['shared/ui-kit/data.ts'], root));
    writeFileSync(join(workspace, 'data.ts'), "export const value: number = 'wrong';\n");
    assert.throws(() => typecheckChangedFiles(pkg, ['shared/ui-kit/data.ts'], root), /not assignable/);
    assert.throws(
      () => typecheckChangedFiles(pkg, ['shared/ui-kit/excluded.ts'], root),
      /excluded from all configured TypeScript projects/,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('Web targeted preparation uses the same explicit fixture selection as workspace checks', () => {
  const source = { SVITLO_WEB_TEST_SELECTION: 'web-fixture-alpha', OTHER: 'preserve' };
  const web = environmentForTargetedWorkspace({ name: '@svitlo/web' }, source);
  assert.equal(web.SVITLO_TEXTBOOK, 'web-fixture-alpha');
  assert.equal(web.OTHER, 'preserve');
  assert.equal(source.SVITLO_TEXTBOOK, undefined);
  assert.deepEqual(environmentForTargetedWorkspace({ name: '@svitlo/ui-kit' }, source), source);
});

/**
 * PR scope scaffold: deleted TypeScript paths are not compiler roots.
 *
 * Implement these as real regression assertions in this *existing* CI suite,
 * not as permanent skipped tests. The implementation must distinguish Git
 * deletions/renames from files absent for other reasons and continue to reject
 * existing but unowned/excluded TypeScript source. Ready workspace checks
 * retain responsibility for unchanged consumers of removed exports.
 */
test.todo('deleted-only .ts/.tsx/.mts/.cts diff selects no nonexistent roots without failing Draft targeted');
test.todo('mixed added/modified/deleted diff checks surviving changed files and reports semantic errors');
test.todo('TypeScript rename checks the new source path without rejecting the deleted previous path');
test.todo('existing unowned or excluded TypeScript files still fail closed and Ready workspace checks remain unchanged');
