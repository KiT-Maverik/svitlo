import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { selectChangedTypeScript, typecheckChangedFiles } from './targeted-typecheck.mjs';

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
