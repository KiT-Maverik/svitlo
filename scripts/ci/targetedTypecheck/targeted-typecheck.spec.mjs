import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectChangedTypeScript } from './targeted-typecheck.mjs';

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
