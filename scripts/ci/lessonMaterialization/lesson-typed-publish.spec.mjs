import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lessonSourceIdentity } from './lesson-typed-gate.mjs';
import { typedManifest, indexed, publish } from './lesson-typed-materialization.mjs';
import { gitBlob } from '../courseMaterialization/course-gate.mjs';

const repo = 'KiT-Maverik/svitlo';
const id = '12345678-1234-4234-8234-123456789001';
const folder = 'content/math/data/lessons/1/' + id;
const source = folder + '/draft.ts';
const raw = Buffer.from('export const authored = { config: {}, production: {} };\n');
const sha256 = value => createHash('sha256').update(value).digest('hex');
const baseHead = 'a'.repeat(40);

async function exercise({
  permission = 'write',
  advance = false,
  mutateProse = false,
  rejectLease = false,
  corruptArtifact = false,
  withScene = false,
  withQuest = false,
} = {}) {
  const originalFetch = globalThis.fetch;
  const env = Object.fromEntries(
    ['GH_TOKEN', 'GITHUB_REPOSITORY', 'LESSON_DEFAULT_BRANCH', 'LESSON_TYPED_REPORT', 'LESSON_TYPED_REPORT_SHA256'].map(
      key => [key, process.env[key]],
    ),
  );
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'svitlo-typed-publish-'));
  const calls = [];
  try {
    const entry = path.join(root, source);
    fs.mkdirSync(path.dirname(entry), { recursive: true });
    fs.writeFileSync(entry, raw);
    const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
    git('init', '-q');
    git('add', '.');
    git('-c', 'user.name=Fixture', '-c', 'user.email=f@example.invalid', 'commit', '-qm', 'reviewed Lesson');
    const head = git('rev-parse', 'HEAD');
    const blob = gitBlob(raw);
    const meta = {
      number: 710,
      repo,
      head,
      branch: 'agent/lesson',
      base: 'develop',
      sourceBlob: blob,
      identity: lessonSourceIdentity(source),
      baseHead,
      actor: 'maintainer',
      operation: 'lesson-stage6',
    };
    const plan = {
      lessonId: id,
      sourcePath: source,
      materializedPath: folder + '/index.ts',
      sourceBlobSha: blob,
      sourceCommitSha: head,
      publishable: false,
      sectionOwners: [],
      diagnostics: [{ code: 'pending-scene', severity: 'warning' }],
      files: [
        { path: folder + '/index.ts', kind: 'typescript', content: 'export const lesson = 1;\n' },
        { path: folder + '/languages.ts', kind: 'typescript', content: 'export const languages = ["en"];\n' },
      ],
    };
    if (withQuest) {
      plan.sectionOwners.push('questPrototype');
      for (const fragment of [
        'index.ts',
        'stages.ts',
        'tasks.ts',
        'stages/start/index.ts',
        'tasks/start/index.ts',
        'stages/start/video/medium/index.ts',
      ]) {
        plan.files.push({
          path: folder + '/sections/questPrototype/' + fragment,
          kind: 'typescript',
          content: '// TODO (BLOCKER): Quest Build-only source.\\nexport {};\\n',
        });
      }
    }
    if (withScene) {
      const scene = '11111111-1111-4111-8111-11111111111a';
      const prefix = 'content/math/scenes/a/' + scene + '/';
      for (const filename of [
        'index.ts',
        'ChooseColor.tsx',
        'ChooseColor.module.css',
        'ChooseColor.constants.ts',
        'ChooseColor.stories.tsx',
        'ChooseColor.unit.spec.tsx',
      ]) {
        plan.files.push({
          path: prefix + filename,
          kind: filename.endsWith('.css') ? 'code' : 'typescript',
          content: '// TODO (BLOCKER): Scene draft awaits Stage 6.3\nexport {};\n',
        });
      }
    }
    const report = typedManifest(plan, meta, raw, indexed(root, 'content/math'), root);
    const reportFile = path.join(root, '.git', 'typed-report.json');
    const reportBytes = Buffer.from(JSON.stringify(report));
    fs.writeFileSync(reportFile, corruptArtifact ? Buffer.concat([reportBytes, Buffer.from(' ')]) : reportBytes);
    Object.assign(process.env, {
      GH_TOKEN: 'fixture-token',
      GITHUB_REPOSITORY: repo,
      LESSON_DEFAULT_BRANCH: 'develop',
      LESSON_TYPED_REPORT: reportFile,
      LESSON_TYPED_REPORT_SHA256: sha256(reportBytes),
    });
    const remote = {
      number: 710,
      state: 'open',
      draft: true,
      body: '',
      head: { sha: head, ref: 'agent/lesson', repo: { full_name: repo } },
      base: { sha: baseHead, ref: 'develop', repo: { full_name: repo } },
    };
    let readPr = 0;
    globalThis.fetch = async (url, options = {}) => {
      const route = url.split('/repos/' + repo + '/')[1];
      const method = options.method || 'GET';
      const data = options.body ? JSON.parse(options.body) : null;
      calls.push({ route, method, data });
      let payload;
      if (route === 'pulls/710') {
        readPr++;
        // Each fresh() inspects twice; advance on the second fresh().
        if (advance && readPr >= 3) remote.head.sha = '0'.repeat(40);
        if (mutateProse && readPr >= 3) remote.body = 'Changed arbitrary PR prose';
        payload = remote;
      } else if (route === 'collaborators/maintainer/permission') payload = { permission };
      else if (route === 'compare/' + baseHead + '...' + head)
        payload = { files: [{ filename: source, status: 'modified', sha: blob }] };
      else if (route.includes('contents/') && route.endsWith('?ref=' + head))
        payload = { type: 'file', sha: blob, size: raw.length };
      else if (route === 'git/commits/' + head && method === 'GET') payload = { tree: { sha: 'b'.repeat(40) } };
      else if (route === 'git/trees' && method === 'POST') payload = { sha: 'c'.repeat(40) };
      else if (route === 'git/commits' && method === 'POST') payload = { sha: 'd'.repeat(40) };
      else if (route === 'git/refs/heads/agent/lesson' && method === 'PATCH') {
        if (rejectLease) return { ok: false, status: 422, json: async () => ({ message: 'not fast-forward' }) };
        payload = { object: { sha: 'd'.repeat(40) } };
      } else throw Error('Unexpected GitHub request: ' + method + ' ' + route);
      return { ok: true, status: 200, json: async () => payload };
    };
    try {
      return { calls, result: await publish(root, meta) };
    } catch (error) {
      error.calls = [...calls];
      throw error;
    }
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('typed publisher makes one atomic no-force draft deletion + index creation commit at exact pinned parent', async () => {
  const { calls } = await exercise();
  const commit = calls.find(call => call.route === 'git/commits' && call.method === 'POST');
  const tree = calls.find(call => call.route === 'git/trees' && call.method === 'POST');
  const lease = calls.find(call => call.route === 'git/refs/heads/agent/lesson');
  assert.equal(commit.data.parents.length, 1);
  assert.equal(commit.data.parents[0].length, 40);
  assert.deepEqual(
    tree.data.tree.map(file => file.path).sort(),
    [source, folder + '/languages.ts', folder + '/index.ts'].sort(),
  );
  assert.deepEqual(
    tree.data.tree.find(file => file.path === source),
    { path: source, mode: '100644', type: 'blob', sha: null },
  );
  assert.equal(lease.data.force, false);
  assert.equal(lease.data.sha, 'd'.repeat(40));
});

test('stale HEAD refuses the branch write after constructing a candidate commit', async () => {
  await assert.rejects(
    () => exercise({ advance: true }),
    error => {
      assert.match(error.message, /HEAD advanced/);
      assert.equal(error.calls.filter(call => call.route === 'git/commits' && call.method === 'POST').length, 1);
      assert.equal(
        error.calls.filter(call => call.method === 'PATCH').length,
        0,
        'stale HEAD must never advance a ref',
      );
      return true;
    },
  );
});

test('PR prose edits do not affect publishing or its atomic branch lease', async () => {
  const { calls } = await exercise({ mutateProse: true });
  assert.equal(calls.filter(call => call.method === 'PATCH').length, 1);
});

test('tampered manifest and unauthorized actor are rejected before any write', async () => {
  for (const [options, expected] of [
    [{ corruptArtifact: true }, /SHA256 attestation/],
    [{ permission: 'read' }, /permission/],
  ]) {
    await assert.rejects(
      () => exercise(options),
      error => {
        assert.match(error.message, expected);
        assert.equal(
          error.calls.filter(call => call.method === 'POST' || call.method === 'PATCH').length,
          0,
          'rejected publisher must not create Git objects or update refs',
        );
        return true;
      },
    );
  }
});

test('non-fast-forward branch lease is never forced or silently retried', async () => {
  await assert.rejects(() => exercise({ rejectLease: true }), /GitHub HTTP 422 for git\/refs\/heads\/agent\/lesson/);
});

test('trusted publisher includes six Scene scaffolds in the same single SHA-pinned non-force commit', async () => {
  const { calls } = await exercise({ withScene: true });
  const commits = calls.filter(call => call.route === 'git/commits' && call.method === 'POST');
  const trees = calls.filter(call => call.route === 'git/trees' && call.method === 'POST');
  assert.equal(commits.length, 1);
  assert.equal(trees.length, 1);
  const paths = trees[0].data.tree.map(entry => entry.path);
  assert.equal(paths.filter(p => p.startsWith('content/math/scenes/')).length, 6);
  assert(paths.includes(source));
  assert(paths.includes(folder + '/index.ts'));
  assert.equal(calls.filter(call => call.method === 'PATCH').length, 1);
  assert.equal(calls.find(call => call.method === 'PATCH').data.force, false);
});

test('trusted publisher creates Quest-owned nested files in one SHA-attested non-force transaction', async () => {
  const { calls } = await exercise({ withQuest: true });
  const trees = calls.filter(call => call.route === 'git/trees' && call.method === 'POST');
  const commits = calls.filter(call => call.route === 'git/commits' && call.method === 'POST');
  const lease = calls.filter(call => call.method === 'PATCH');
  assert.equal(trees.length, 1);
  assert.equal(commits.length, 1);
  assert.equal(lease.length, 1);
  assert.equal(lease[0].data.force, false);
  const paths = trees[0].data.tree.map(item => item.path);
  for (const file of [
    'sections/questPrototype/index.ts',
    'sections/questPrototype/stages.ts',
    'sections/questPrototype/tasks.ts',
    'sections/questPrototype/stages/start/index.ts',
    'sections/questPrototype/tasks/start/index.ts',
    'sections/questPrototype/stages/start/video/medium/index.ts',
  ])
    assert(paths.includes(folder + '/' + file), file);
  assert(paths.includes(source), 'delete only pinned draft.ts');
});
