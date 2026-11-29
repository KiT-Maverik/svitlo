import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';

import {
  authoredLessonStage,
  isCanonicalLessonDraftPath,
  changedLessonDraftPaths,
  exactSourceAtCommit,
  validateLessonEditorialSource,
  run,
} from './check-lesson-draft.mjs';

const head = 'a'.repeat(40);
const base = 'b'.repeat(40);
const path = 'content/playground/data/lessons/1/12345678-1234-4234-8234-123456789001/draft.ts';
const second = 'content/playground/data/lessons/2/12345678-1234-4234-8234-123456789002/draft.ts';
const stage2 =
  'import type { LessonWorkflowStage2 } from "@svitlo/engine/build";\n' +
  'export default { config: {}, production: {} } satisfies LessonWorkflowStage2;\n';
const stage1 =
  'import type { LessonWorkflowStage1 } from "@svitlo/engine/build";\n' +
  'export default { config: {}, production: {} } satisfies LessonWorkflowStage1;\n';

test('only canonical Lesson root drafts are selected, not bank or changed arbitrary paths', () => {
  assert.equal(isCanonicalLessonDraftPath(path), true);
  for (const invalid of [
    path.replace('/lessons/1/', '/lessons/2/'),
    path.replace('/draft.ts', '/questions/draft.ts'),
    path.replace('/draft.ts', '/flashcards/draft.ts'),
    path.replace('/data/', '/../data/'),
    'content/playground/data/courses/1/12345678-1234-4234-8234-123456789001/draft.ts',
  ])
    assert.equal(isCanonicalLessonDraftPath(invalid), false, invalid);
  const list = changedLessonDraftPaths(base, head, () =>
    Buffer.from(
      second +
        '\0' +
        path +
        '\0' +
        'content/playground/data/lessons/1/12345678-1234-4234-8234-123456789001/questions/draft.ts\0',
    ),
  );
  assert.deepEqual(list, [path, second]);
  assert.throws(() => changedLessonDraftPaths('oops', head, () => Buffer.alloc(0)), /SHAs/);
});

test('reads only a pinned regular Git blob with valid UTF-8 and canonical path', () => {
  const contents = Buffer.from(stage2);
  const objectSha = createHash('sha1')
    .update('blob ' + contents.length + '\0')
    .update(contents)
    .digest('hex');
  const calls = [];
  const execute = args => {
    calls.push(args[0]);
    if (args[0] === 'ls-tree') return Buffer.from('100644 blob ' + objectSha + '\t' + path + '\0');
    if (args[0] === 'cat-file') return contents;
    throw Error('Unexpected git subcommand');
  };
  assert.equal(exactSourceAtCommit(path, head, execute), stage2);
  assert.deepEqual(calls, ['ls-tree', 'cat-file']);
  assert.throws(
    () => exactSourceAtCommit(path, head, () => Buffer.from('120000 blob ' + objectSha + '\t' + path + '\0')),
    /regular/,
  );
  assert.throws(
    () =>
      exactSourceAtCommit(path, head, args =>
        args[0] === 'ls-tree'
          ? Buffer.from('100644 blob ' + objectSha + '\t' + path + '\0')
          : Buffer.from([0xc3, 0x28]),
      ),
    /UTF-8/,
  );
});

test('AST stage selection supports Stage 1/2 and Course seeds but not executable or unknown root type', () => {
  assert.equal(authoredLessonStage(stage2), 'LessonWorkflowStage2');
  assert.equal(authoredLessonStage(stage1), 'LessonWorkflowStage1');
  assert.equal(
    authoredLessonStage('const draft = {} satisfies LessonWorkflowStage2; export default draft;'),
    'LessonWorkflowStage2',
  );
  assert.equal(
    authoredLessonStage('export default {} satisfies CourseWorkflowLessonSeed;'),
    'CourseWorkflowLessonSeed',
  );
  for (const invalid of [
    'export default {} satisfies LessonWorkflowStage9;',
    'export default evil();',
    'export default { x: } satisfies LessonWorkflowStage2;',
  ])
    assert.throws(() => authoredLessonStage(invalid));
});

test('correct stage-specific Reader dispatch and no materialization or runtime imports of candidate code', () => {
  const calls = [];
  const engine = {
    readLessonStage1Draft: text => calls.push('stage1:' + text.length),
    readDeclarativeDraft: (text, kind) => calls.push('stage2:' + kind + ':' + text.length),
    readLessonSeedSyntax: text => calls.push('seed:' + text.length),
  };
  assert.equal(validateLessonEditorialSource(stage1, path, engine).skipped, false);
  assert.equal(validateLessonEditorialSource(stage2, path, engine).skipped, false);
  assert.deepEqual(calls, ['stage1:' + stage1.length, 'stage2:lesson:' + stage2.length]);
  const seed = 'export default {} satisfies CourseWorkflowLessonSeed;';
  assert.equal(validateLessonEditorialSource(seed, path, engine).skipped, true);
  assert.deepEqual(calls, ['stage1:' + stage1.length, 'stage2:lesson:' + stage2.length, 'seed:' + seed.length]);
  assert.throws(
    () =>
      validateLessonEditorialSource(stage2, path, {
        readDeclarativeDraft: () => {
          throw Error('config.intro.production.prompt missing');
        },
      }),
    /config.intro.production.prompt/,
  );
});

test('two changed source stages validate against distinct readers without pretending a Course seed passed', () => {
  const seed = 'export default {} satisfies CourseWorkflowLessonSeed;';
  const sources = new Map([
    [path, stage2],
    [second, seed],
  ]);
  const blobFor = value =>
    createHash('sha1')
      .update('blob ' + Buffer.byteLength(value) + '\0')
      .update(value)
      .digest('hex');
  const ids = new Map([...sources].map(([p, text]) => [blobFor(text), text]));
  const execute = args => {
    if (args[0] === 'diff') return Buffer.from(path + '\0' + second + '\0');
    if (args[0] === 'ls-tree') {
      const file = args.at(-1);
      return Buffer.from('100644 blob ' + blobFor(sources.get(file)) + '\t' + file + '\0');
    }
    if (args[0] === 'cat-file') return Buffer.from(ids.get(args[2]));
    throw Error('Unexpected git invocation: ' + args[0]);
  };
  let parsed = 0;
  const result = run(['--changed', base, head], {
    exec: execute,
    engine: {
      readDeclarativeDraft: () => parsed++,
      readLessonStage1Draft: () => parsed++,
      readLessonSeedSyntax: () => {},
    },
  });
  assert.deepEqual(result, { checked: 1, seeds: 1 });
  assert.equal(parsed, 1);
});
