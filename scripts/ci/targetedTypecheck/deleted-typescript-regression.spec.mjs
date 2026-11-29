/**
 * Regression for #961: a legitimate materializer deletion must not block a
 * Draft semantic check, but errors in surviving changed sources must still fail.
 * Each fixture uses real Git BASE...HEAD status diffs, never guessed file states.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { changedFileStatuses } from '../prDiff/changed-files.mjs';
import {
  selectChangedTypeScript,
  selectLiveChangedTypeScript,
  typecheckChangedFiles,
  run,
} from './targeted-typecheck.mjs';

const playground = 'content/playground';
const engine = 'shared/engine';
const lesson = playground + '/draft.ts';
const pkg = { path: playground, name: '@svitlo/playground', scripts: { 'code:check:types': 'tsc -p tsconfig.json' } };
const enginePkg = { path: engine, name: '@svitlo/engine', scripts: { 'code:check:types': 'tsc -p tsconfig.json' } };
const workspaces = [pkg, enginePkg];
const config = JSON.stringify({
  compilerOptions: {
    strict: true,
    noEmit: true,
    target: 'ES2022',
    module: 'ESNext',
    moduleResolution: 'Node',
    jsx: 'preserve',
  },
  include: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
});

function fixture(initial, change, verify) {
  const root = mkdtempSync(join(tmpdir(), 'svitlo-deleted-ts-'));
  const write = (file, content) => {
    const full = join(root, file);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
  };
  const remove = file => unlinkSync(join(root, file));
  const rename = (from, to) => {
    mkdirSync(dirname(join(root, to)), { recursive: true });
    renameSync(join(root, from), join(root, to));
  };
  const git = (...args) =>
    execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: 'CI',
        GIT_AUTHOR_EMAIL: 'ci@example.test',
        GIT_COMMITTER_NAME: 'CI',
        GIT_COMMITTER_EMAIL: 'ci@example.test',
      },
    }).trim();
  try {
    git('init', '-b', 'develop');
    for (const [file, content] of Object.entries({
      'package.json': JSON.stringify({ private: true, workspaces: ['content/*', 'shared/*'] }),
      [playground + '/package.json']: JSON.stringify({ name: pkg.name, scripts: pkg.scripts }),
      [engine + '/package.json']: JSON.stringify({ name: enginePkg.name, scripts: enginePkg.scripts }),
      [playground + '/tsconfig.json']: config,
      [engine + '/tsconfig.json']: config,
      ...initial,
    }))
      write(file, content);
    git('add', '.');
    git('commit', '-m', 'base');
    const base = git('rev-parse', 'HEAD');
    change({ write, remove, rename });
    git('add', '-A');
    git('commit', '-m', 'feature');
    const head = git('rev-parse', 'HEAD');
    assert.match(base, /^[a-f0-9]{40}$/);
    assert.match(head, /^[a-f0-9]{40}$/);
    const statuses = changedFileStatuses(base, head, root);
    const roots = selectLiveChangedTypeScript(statuses, root);
    const scope = selectChangedTypeScript(roots.live, workspaces);
    verify({ root, base, head, statuses, roots, scope, write, remove });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('deletion-only diff has no live TypeScript roots, including unowned deleted files', () => {
  fixture(
    { [lesson]: 'export const draft = 1;\n', 'scripts/orphan.ts': 'export const orphan = 1;\n' },
    ({ remove }) => {
      remove(lesson);
      remove('scripts/orphan.ts');
    },
    ({ root, base, head, statuses, roots, scope }) => {
      assert.doesNotThrow(() => run(base, head, { checkoutRoot: root }));
      assert.deepEqual(
        statuses.map(item => item.status),
        ['D', 'D'],
      );
      assert.deepEqual(roots.live, []);
      assert.deepEqual(roots.deleted.sort(), [lesson, 'scripts/orphan.ts'].sort());
      assert.deepEqual(roots.missing, []);
      assert.equal(scope.selected.size, 0);
      assert.deepEqual(scope.unsupported, []);
      // No owning project is selected; run() returns before npm/dependency builds.
    },
  );
});

test('deleted draft plus generated index and TSX Scene checks all surviving sources', () => {
  const index = playground + '/data/lesson/index.ts';
  const scene = playground + '/scenes/lesson.tsx';
  fixture(
    { [lesson]: 'export const draft = 1;\n' },
    ({ remove, write }) => {
      remove(lesson);
      write(index, 'export const lesson: number = 1;\n');
      write(scene, 'export const scene: number = 2;\n');
    },
    ({ root, base, head, statuses, roots, scope }) => {
      assert.doesNotThrow(() => run(base, head, { checkoutRoot: root }));
      assert.deepEqual(statuses.map(item => item.status).sort(), ['A', 'A', 'D']);
      assert.deepEqual(roots.deleted, [lesson]);
      assert.deepEqual(scope.unsupported, []);
      assert.deepEqual(scope.selected.get(pkg.name).files.sort(), [index, scene].sort());
      assert.doesNotThrow(() => typecheckChangedFiles(pkg, roots.live, root));
    },
  );
});

test('renaming across workspaces selects only the new destination with --no-renames', () => {
  const previous = playground + '/source.ts';
  const next = engine + '/moved.ts';
  fixture(
    { [previous]: 'export const moved: number = 3;\n' },
    ({ rename }) => rename(previous, next),
    ({ root, statuses, roots, scope }) => {
      assert.deepEqual(
        statuses,
        [
          { status: 'D', path: previous },
          { status: 'A', path: next },
        ].sort((a, b) => a.path.localeCompare(b.path)),
      );
      assert.deepEqual(roots.live, [next]);
      assert.deepEqual(roots.deleted, [previous]);
      assert.equal(scope.selected.has(pkg.name), false);
      assert.deepEqual(scope.selected.get(enginePkg.name).files, [next]);
      assert.doesNotThrow(() => typecheckChangedFiles(enginePkg, roots.live, root));
    },
  );
});

test('an invalid surviving source fails compiler semantics even when another file is deleted', () => {
  const invalid = playground + '/invalid.ts';
  fixture(
    { [lesson]: 'export const draft = 1;\n' },
    ({ remove, write }) => {
      remove(lesson);
      write(invalid, "export const value: number = 'bad';\n");
    },
    ({ root, roots, scope }) => {
      assert.deepEqual(roots.deleted, [lesson]);
      assert.deepEqual(scope.selected.get(pkg.name).files, [invalid]);
      assert.throws(() => typecheckChangedFiles(pkg, roots.live, root), /not assignable to type/);
    },
  );
});

test('surviving unowned and excluded files fail closed; unexpected missing additions are not deletions', () => {
  const excluded = playground + '/excluded.ts';
  const added = playground + '/added.ts';
  const orphan = 'scripts/ci/orphan.ts';
  fixture(
    {
      [playground + '/tsconfig.json']: JSON.stringify({
        compilerOptions: { strict: true, target: 'ES2022', noEmit: true },
        include: ['kept.ts'],
      }),
      [playground + '/kept.ts']: 'export const kept = 1;\n',
    },
    ({ write }) => {
      write(excluded, 'export const excluded = 1;\n');
      write(added, 'export const added = 1;\n');
      write(orphan, 'export const orphan = 1;\n');
    },
    ({ root, roots, scope, remove }) => {
      assert.deepEqual(scope.unsupported, [orphan + ': no owning TypeScript workspace']);
      assert.throws(
        () => typecheckChangedFiles(pkg, [excluded], root),
        /excluded from all configured TypeScript projects/,
      );
      remove(added); // Simulate a damaged HEAD checkout after the Git diff.
      const rechecked = selectLiveChangedTypeScript(
        [
          { status: 'A', path: added },
          { status: 'D', path: lesson },
        ],
        root,
      );
      assert.deepEqual(rechecked.live, []);
      assert.deepEqual(rechecked.deleted, [lesson]);
      assert.match(rechecked.missing.join('\n'), /changed \(A\) TypeScript source missing from HEAD checkout/);
      assert.deepEqual(roots.missing, []);
    },
  );
});

test('a changed importer of deleted module fails; unchanged importers are outside targeted coverage', () => {
  const module = playground + '/removed.ts';
  const importer = playground + '/importer.ts';
  const sources = {
    [module]: 'export type Value = number;\n',
    [importer]: "import type { Value } from './removed';\nexport const value: Value = 1;\n",
  };
  fixture(
    sources,
    ({ remove, write }) => {
      remove(module);
      write(importer, sources[importer] + '// surviving importer changed\n');
    },
    ({ root, roots, scope }) => {
      assert.deepEqual(roots.live, [importer]);
      assert.deepEqual(roots.deleted, [module]);
      assert.deepEqual(scope.selected.get(pkg.name).files, [importer]);
      assert.throws(() => typecheckChangedFiles(pkg, roots.live, root), /Cannot find module/);
    },
  );
  fixture(
    sources,
    ({ remove }) => remove(module),
    ({ roots, scope }) => {
      assert.deepEqual(roots.live, []);
      assert.deepEqual(roots.deleted, [module]);
      assert.equal(scope.selected.size, 0); // Ready workspace checks own the unchanged consumer.
    },
  );
});
