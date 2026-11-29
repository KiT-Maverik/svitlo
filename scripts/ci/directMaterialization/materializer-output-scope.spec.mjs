import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { gitBlob } from '../courseMaterialization/course-gate.mjs';
import { lessonSourceIdentity, typedPath } from '../lessonMaterialization/lesson-typed-gate.mjs';
import {
  indexed,
  typedManifest,
  verifyTypedManifest,
  readTypedReport,
} from '../lessonMaterialization/lesson-typed-materialization.mjs';
import { safeOwnedSourceFile, assertOutputPathInventory } from './source-output-scope.mjs';
import { checkEpisodeTargets } from '../episodeMaterialization/episode-transaction.mjs';
import { checkAssessmentTargets } from '../assessmentMaterialization/assessment-transaction.mjs';
import { verifyTypedManifest as verifyBankManifest } from '../bankMaterialization/bank-typed-materialization.mjs';

const id = '12345678-1234-4234-8234-123456789001';
const folder = 'content/math/data/lessons/1/' + id;
const source = folder + '/draft.ts';
const original = Buffer.from('export default {} satisfies LessonWorkflowStage2;\n');
const digest = value => createHash('sha256').update(value).digest('hex');
const textFile = (relative, kind = 'typescript') => ({
  path: folder + '/' + relative,
  kind,
  content: 'export const generated = true;\n',
});

function fixture(callback) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'svitlo-owned-output-'));
  try {
    fs.mkdirSync(path.dirname(path.join(root, source)), { recursive: true });
    fs.writeFileSync(path.join(root, source), original);
    const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
    git('init', '-q');
    git('add', '.');
    git('-c', 'user.name=Fixture', '-c', 'user.email=f@example.invalid', 'commit', '-qm', 'pinned source');
    const head = git('rev-parse', 'HEAD');
    const meta = {
      number: 960,
      repo: 'KiT-Maverik/svitlo',
      head,
      branch: 'agent/lesson',
      base: 'develop',
      baseHead: 'b'.repeat(40),
      actor: 'owner',
      sourceBlob: gitBlob(original),
      identity: lessonSourceIdentity(source),
      operation: 'lesson-stage6',
    };
    // Mirrors the concrete Quest renderer: it owns its own file names,
    // and delegates each Stage/Task directory to its actual child renderer.
    const plan = {
      lessonId: id,
      sourcePath: source,
      materializedPath: folder + '/index.ts',
      sourceBlobSha: meta.sourceBlob,
      sourceCommitSha: head,
      publishable: false,
      sectionOwners: ['questPrototype'],
      diagnostics: [{ code: 'quest-build-only', severity: 'warning' }],
      files: [
        textFile('index.ts'),
        textFile('constants.ts'),
        textFile('sections/questPrototype/index.ts'),
        textFile('sections/questPrototype/stages.ts'),
        textFile('sections/questPrototype/tasks.ts'),
        textFile('sections/questPrototype/stages/start/index.ts'),
        textFile('sections/questPrototype/stages/start/content/video/index.ts'),
        textFile('sections/questPrototype/tasks/start/index.ts'),
        textFile('sections/questPrototype/tasks/start/scene/index.ts'),
      ],
    };
    return callback({ root, meta, plan, tracked: indexed(root, 'content/math') });
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('real Quest-shaped Stage 6 source passes both trusted Lesson gates without leaf-name exceptions', () =>
  fixture(({ root, meta, plan, tracked }) => {
    const manifest = typedManifest(plan, meta, original, tracked, root);
    assert.equal(verifyTypedManifest(manifest, meta, root, tracked, original), plan.files.length + 1);
    assert.deepEqual(manifest.sectionOwners, ['questPrototype']);
    assert.equal(manifest.publishable, false);
    for (const name of ['stages.ts', 'tasks.ts', 'stages/start/index.ts', 'tasks/start/scene/index.ts']) {
      const file = folder + '/sections/questPrototype/' + name;
      assert(typedPath(file, meta.identity, manifest.sectionOwners, 'typescript'), file);
      const entry = manifest.entries.find(row => row.path === file);
      assert.equal(entry.kind, 'typescript');
      assert.equal(entry.sha256, digest(Buffer.from('export const generated = true;\n')));
    }
    assert.equal(manifest.entries.find(row => row.path === source).action, 'delete');
  }));

test('forged siblings, owner omissions, duplicate, traversal, collisions and kind spoofing fail closed', () =>
  fixture(({ root, meta, plan, tracked }) => {
    const create = candidate => typedManifest(candidate, meta, original, tracked, root);
    const forged = structuredClone(plan);
    forged.files.push(textFile('sections/other/index.ts'));
    assert.throws(() => create(forged), /out-of-scope/);
    const missing = structuredClone(plan);
    missing.files = missing.files.filter(f => !f.path.endsWith('/questPrototype/index.ts'));
    assert.throws(() => create(missing), /Missing required/);
    const duplicate = structuredClone(plan);
    duplicate.files.push({ ...plan.files[3] });
    assert.throws(() => create(duplicate), /Duplicate/);
    const mismatched = structuredClone(plan);
    mismatched.files[3].kind = 'markdown';
    assert.throws(() => create(mismatched), /out-of-scope/);
    const reserved = structuredClone(plan);
    reserved.files.push(textFile('sections/questPrototype/draft.ts'));
    assert.throws(() => create(reserved), /out-of-scope/);
    const extraRoot = structuredClone(plan);
    extraRoot.files.push(textFile('rogue.ts'));
    assert.throws(() => create(extraRoot), /out-of-scope/);
    for (const bad of [
      'sections/questPrototype/../other/index.ts',
      'sections/questPrototype//index.ts',
      'sections/questPrototype/%2e%2e/index.ts',
      'sections/questPrototype/évil.ts',
      'sections/questPrototype/stages/./index.ts',
      'sections/questPrototype/stages\\evil.ts',
      'sections/questPrototype/.hidden.ts',
    ]) {
      const changed = structuredClone(plan);
      changed.files[3].path = folder + '/' + bad;
      assert.throws(() => create(changed), /out-of-scope/, bad);
    }
    const wrongBook = structuredClone(plan);
    wrongBook.files[3].path = plan.files[3].path.replace('content/math/', 'content/art/');
    assert.throws(() => create(wrongBook), /out-of-scope/);
    const colliding = structuredClone(plan);
    colliding.files.push(textFile('sections/questPrototype/Stages.ts'));
    assert.throws(() => create(colliding), /case-colliding/);
    fs.mkdirSync(path.join(root, folder, 'sections/questPrototype'), { recursive: true });
    fs.symlinkSync(root, path.join(root, folder, 'sections/questPrototype/stages'));
    assert.throws(() => create(plan), /Symlink/);
  }));

test('publisher independently rejects forged entries and rehashed contents without a sealed analyzer artifact', () =>
  fixture(({ root, meta, plan, tracked }) => {
    const manifest = typedManifest(plan, meta, original, tracked, root);
    const badOwner = structuredClone(manifest);
    badOwner.sectionOwners = [];
    assert.throws(() => verifyTypedManifest(badOwner, meta, root, tracked, original), /Unsafe|owner/i);
    const badEntry = structuredClone(manifest);
    badEntry.entries[0].kind = 'markdown';
    assert.throws(() => verifyTypedManifest(badEntry, meta, root, tracked, original), /Unsafe/);
    const extra = structuredClone(manifest);
    extra.entries.push({ ...extra.entries[0], path: folder + '/sections/sibling/index.ts' });
    assert.throws(() => verifyTypedManifest(extra, meta, root, tracked, original), /Unsafe/);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'svitlo-sealed-owner-'));
    const previous = [process.env.LESSON_TYPED_REPORT, process.env.LESSON_TYPED_REPORT_SHA256];
    try {
      const filename = path.join(dir, 'manifest.json');
      const bytes = Buffer.from(JSON.stringify(manifest));
      fs.writeFileSync(filename, bytes);
      process.env.LESSON_TYPED_REPORT = filename;
      process.env.LESSON_TYPED_REPORT_SHA256 = digest(bytes);
      assert.equal(readTypedReport().entries.length, manifest.entries.length);
      // Self-declaring a new owner is not authorization: the privileged
      // publisher receives an expected digest from the trusted analyzer.
      const forged = structuredClone(manifest);
      forged.sectionOwners.push('sibling');
      fs.writeFileSync(filename, JSON.stringify(forged));
      assert.throws(() => readTypedReport(), /SHA256 attestation/);
    } finally {
      for (const [key, value] of [
        ['LESSON_TYPED_REPORT', previous[0]],
        ['LESSON_TYPED_REPORT_SHA256', previous[1]],
      ]) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }));

test('same-textbook Scene exception is all-or-nothing; lexical checks never grant cross-root access', () =>
  fixture(({ root, meta, plan, tracked }) => {
    const scene = '11111111-1111-4111-8111-11111111111a';
    const prefix = 'content/math/scenes/a/' + scene + '/';
    const names = [
      'index.ts',
      'ChooseColor.tsx',
      'ChooseColor.module.css',
      'ChooseColor.constants.ts',
      'ChooseColor.stories.tsx',
      'ChooseColor.unit.spec.tsx',
    ];
    const complete = structuredClone(plan);
    complete.files.push(
      ...names.map(name => ({
        path: prefix + name,
        kind: name.endsWith('.css') ? 'code' : 'typescript',
        content: '/* blocked draft */\n',
      })),
    );
    assert.doesNotThrow(() => typedManifest(complete, meta, original, tracked, root));
    const partial = structuredClone(complete);
    partial.files.pop();
    assert.throws(() => typedManifest(partial, meta, original, tracked, root), /Incomplete/);
    const cross = structuredClone(complete);
    cross.files.at(-1).path = cross.files.at(-1).path.replace('content/math/', 'content/art/');
    assert.throws(() => typedManifest(cross, meta, original, tracked, root), /out-of-scope/);
    assert.equal(safeOwnedSourceFile('index.ts', 'typescript'), true);
    assert.equal(safeOwnedSourceFile('stages.ts', 'typescript'), true);
    assert.equal(safeOwnedSourceFile('private.ts', 'code'), true, 'Code file stem belongs to child');
    assert.equal(safeOwnedSourceFile('source.rkt', 'code'), true, 'new Code extension need not update root');
    assert.equal(safeOwnedSourceFile('source.rkt', 'typescript'), false, 'kind and extension must agree');
    assert.equal(safeOwnedSourceFile('source.ts', 'markdown'), false);
    assert.equal(safeOwnedSourceFile('source.rkt.exe', 'code'), false, 'double extensions are not generic Code files');
    assert.equal(safeOwnedSourceFile('nested/%2e%2e/index.ts', 'typescript'), false);
    assert.throws(() => assertOutputPathInventory(['a/index.ts', 'A/index.ts']), /case-colliding/);
    assert.throws(() => assertOutputPathInventory(['a/index.ts', 'a/index.ts/b.ts']), /collision/);
  }));

test('Episode and Assessment pinned placements accept child-owned TS without cross-root scope escape', () => {
  const meta = {
    textbookRoot: 'content/math',
    courseRoot: 'content/math/data/courses/1/' + id,
    placement: 'questPlacement',
    sourceBlobSha: 'a'.repeat(40),
    parentBlobSha: 'b'.repeat(40),
    stubBlobSha: 'c'.repeat(40),
  };
  meta.sourcePath = meta.courseRoot + '/' + meta.placement + '/draft.ts';
  meta.parentPath = meta.courseRoot + '/index.ts';
  const tree = new Map([
    [meta.sourcePath, { type: 'blob', mode: '100644', sha: meta.sourceBlobSha }],
    [meta.parentPath, { type: 'blob', mode: '100644', sha: meta.parentBlobSha }],
    [meta.sourcePath.replace(/draft\.ts$/, 'stub.ts'), { type: 'blob', mode: '100644', sha: meta.stubBlobSha }],
  ]);
  const owned = meta.courseRoot + '/' + meta.placement + '/';
  const files = [
    { path: owned + 'index.ts', kind: 'typescript', content: 'export {};\n' },
    { path: owned + 'sections/questPrototype/stages.ts', kind: 'typescript', content: 'export {};\n' },
    { path: owned + 'sections/questPrototype/index.ts', kind: 'typescript', content: 'export {};\n' },
  ];
  assert.equal(checkEpisodeTargets(meta, files, tree), true);
  assert.equal(checkAssessmentTargets(meta, files, tree), true);
  const newChildCode = {
    path: owned + 'sections/questPrototype/renderReport.rkt',
    kind: 'code',
    content: '(displayln 1)\n',
  };
  assert.equal(checkEpisodeTargets(meta, [...files, newChildCode], tree), true);
  assert.equal(checkAssessmentTargets(meta, [...files, newChildCode], tree), true);
  assert.throws(
    () => checkEpisodeTargets(meta, [...files, { ...newChildCode, kind: 'typescript' }], tree),
    /Invalid|duplicate/,
  );
  assert.throws(
    () => checkAssessmentTargets(meta, [...files, { ...newChildCode, kind: 'typescript' }], tree),
    /unsafe|duplicate/,
  );
  const sibling = { path: meta.courseRoot + '/other/index.ts', kind: 'typescript', content: 'bad' };
  assert.throws(() => checkEpisodeTargets(meta, [...files, sibling], tree), /Invalid|duplicate/);
  assert.throws(() => checkAssessmentTargets(meta, [...files, sibling], tree), /unsafe|duplicate/);
});

test('Bank publisher keeps its own rooted bank and rejects arbitrary sibling outputs', () => {
  const identity = lessonSourceIdentity(source);
  const meta = { bank: 'questions', identity, sourcePath: source, sourceBlob: 'a'.repeat(40) };
  const file = relative => {
    const data = Buffer.from('export {};\n');
    return { path: folder + '/questions/' + relative, base64: data.toString('base64'), sha256: digest(data) };
  };
  const report = {
    version: 3,
    meta,
    deletedSource: { path: source, blobSha: meta.sourceBlob },
    inputSha256: digest(original),
    files: [file('index.ts'), file('selectOneAnswer/index.ts'), file('selectOneAnswer/prompt.ts')],
  };
  assert.equal(verifyBankManifest(report, meta).length, 3);
  const foreign = structuredClone(report);
  foreign.files[2].path = folder + '/flashcards/selectOneAnswer/prompt.ts';
  assert.throws(() => verifyBankManifest(foreign, meta), /Unallowlisted/);
});
