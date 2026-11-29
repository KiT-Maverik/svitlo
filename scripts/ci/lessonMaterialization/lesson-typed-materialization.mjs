#!/usr/bin/env node
/**
 * @fileoverview Typed Lesson Stage 6.1 GitHub PR orchestration.
 * ANALYZE: trusted read token and isolated direct materializer execution.
 * PUBLISH: dependency-free trusted Git API, exact SHA-attested manifest, one
 * no-clobber Git tree transition at the authorized PR head.
 * Candidate TS runs only in a credential-free worker, never in the publisher.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { inspectTyped, lessonSourceIdentity, typedPath, assertSceneScaffoldPaths } from './lesson-typed-gate.mjs';
import { assertOutputPathInventory } from '../directMaterialization/source-output-scope.mjs';
import { gitBlob, github, requireActor, report } from '../courseMaterialization/course-gate.mjs';

const sha = /^[0-9a-f]{40}$/;
const hash = /^[0-9a-f]{64}$/;
const ROOT = fileURLToPath(new URL('../../..', import.meta.url));
const MAX_COUNT = 512;
const MAX_SINGLE = 4 * 1024 * 1024;
const MAX_TOTAL = 24 * 1024 * 1024;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

export function typedMeta(encoded = process.env.LESSON_TYPED_META_B64) {
  if (typeof encoded !== 'string' || encoded.length > 24000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded))
    throw Error('Missing or invalid typed Lesson authorization');
  const info = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'));
  if (
    !Number.isSafeInteger(info.number) ||
    info.number < 1 ||
    info.operation !== 'lesson-stage6' ||
    info.repo !== process.env.GITHUB_REPOSITORY ||
    !sha.test(info.head || '') ||
    !sha.test(info.sourceBlob || '') ||
    !/^[A-Za-z0-9-]+$/.test(info.actor || '') ||
    !sha.test(info.baseHead || '') ||
    !info.identity?.source ||
    JSON.stringify(info.identity) !== JSON.stringify(lessonSourceIdentity(info.identity.source))
  )
    throw Error('Malformed typed Lesson authorization snapshot');
  return info;
}

function git(root, args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }).trim();
}
export function checkedTypedRoot(meta) {
  if (!process.env.LESSON_TYPED_CANDIDATE) throw Error('Candidate root missing');
  const root = fs.realpathSync(process.env.LESSON_TYPED_CANDIDATE);
  if (
    !fs.statSync(root).isDirectory() ||
    !fs.existsSync(path.join(root, '.git')) ||
    git(root, ['rev-parse', 'HEAD']) !== meta.head
  )
    throw Error('Typed candidate is not the pinned Lesson HEAD');
  if (git(root, ['status', '--porcelain=v1', '--untracked-files=all']))
    throw Error('Typed Lesson candidate must be clean');
  return root;
}

/** No symlink/ancestor escape, including untracked source/output folders. */
export function safeTarget(root, relative, requireFile = false) {
  if (
    typeof relative !== 'string' ||
    relative.startsWith('/') ||
    relative.includes('//') ||
    relative.includes('\\') ||
    relative.split('/').some(part => !part || part === '.' || part === '..')
  )
    throw Error('Unsafe Lesson source/output path');
  let target = root;
  for (const part of relative.split('/')) {
    target = path.join(target, part);
    try {
      const stat = fs.lstatSync(target);
      if (stat.isSymbolicLink()) throw Error('Symlink in Lesson source/output ancestry: ' + relative);
      if (target !== path.join(root, relative) && !stat.isDirectory())
        throw Error('Non-directory Lesson source/output ancestor: ' + relative);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  if (requireFile && (!fs.existsSync(target) || !fs.lstatSync(target).isFile()))
    throw Error('Expected regular tracked Lesson source: ' + relative);
  return target;
}
export function indexed(root, pkg) {
  const entries = execFileSync('git', ['ls-files', '-s', '-z', '--', pkg], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  })
    .split('\0')
    .filter(Boolean);
  const paths = new Set();
  for (const entry of entries) {
    const tab = entry.indexOf('\t');
    if (tab < 0) throw Error('Invalid Git tracked entry');
    const [mode] = entry.slice(0, tab).split(' ');
    if (!['100644', '100755'].includes(mode)) throw Error('Nonregular path in Lesson textbook');
    const name = entry.slice(tab + 1);
    if (paths.has(name)) throw Error('Duplicate tracked Lesson source');
    paths.add(name);
  }
  return paths;
}
export function matchingSnapshot(a, b) {
  return (
    a.number === b.number &&
    a.repo === b.repo &&
    a.head === b.head &&
    a.branch === b.branch &&
    a.base === b.base &&
    a.baseHead === b.baseHead &&
    a.sourceBlob === b.sourceBlob &&
    JSON.stringify(a.identity) === JSON.stringify(b.identity)
  );
}
async function fresh(meta) {
  await requireActor(meta.actor);
  const live = await inspectTyped(meta.number, meta.head);
  if (!matchingSnapshot(meta, live)) throw Error('Typed Lesson HEAD, identity or pinned source changed');
}
function sourceBytes(root, meta) {
  const filename = safeTarget(root, meta.identity.source, true);
  const bytes = fs.readFileSync(filename);
  if (
    bytes.length > MAX_SINGLE ||
    gitBlob(bytes) !== meta.sourceBlob ||
    !Buffer.from(bytes.toString('utf8'), 'utf8').equals(bytes)
  )
    throw Error('Stage 2 source differs from pinned Git blob or is not UTF-8');
  return bytes;
}

/**
 * Only the trusted Lesson dispatcher may grant a direct Section directory.
 * Concrete Section/Block renderers own everything nested there. This bounded
 * inventory is attested by the tokenless analyzer; the publisher accepts it
 * only from the byte-hashed analysis artifact, not from PR-authored metadata.
 */
export function assertSectionOwners(owners, paths, identity) {
  if (!Array.isArray(owners) || owners.length > 128)
    throw Error('Missing or oversized trusted Lesson Section owner inventory');
  const names = new Set();
  for (const owner of owners) {
    if (
      typeof owner !== 'string' ||
      owner.length > 64 ||
      !/^[A-Za-z][A-Za-z0-9]*$/.test(owner) ||
      ['constructor', 'prototype', '__proto__'].includes(owner.toLowerCase()) ||
      names.has(owner.toLowerCase())
    )
      throw Error('Invalid, duplicate or ambiguous Lesson Section owner');
    names.add(owner.toLowerCase());
    if (!paths.has(identity.folder + '/sections/' + owner + '/index.ts'))
      throw Error('Missing required trusted Lesson Section owner index: ' + owner);
  }
  return owners;
}

function asEntry(pathname, action, bytes, kind) {
  if (!bytes.length || bytes.length > MAX_SINGLE || !Buffer.from(bytes.toString('utf8'), 'utf8').equals(bytes))
    throw Error('Invalid Lesson Stage 6 output UTF-8 or size: ' + pathname);
  return { path: pathname, action, kind, sha256: digest(bytes), data: bytes.toString('base64') };
}

/** Creating index.ts and deleting the reviewed draft constitute one atomic transition. */
export function typedManifest(plan, meta, original, tracked, root) {
  if (
    plan?.sourcePath !== meta.identity.source ||
    plan.materializedPath !== meta.identity.folder + '/index.ts' ||
    plan.lessonId !== meta.identity.id ||
    plan.sourceBlobSha !== meta.sourceBlob ||
    plan.sourceCommitSha !== meta.head ||
    plan.publishable !== false ||
    !Array.isArray(plan.sectionOwners) ||
    !Array.isArray(plan.files) ||
    plan.files.length < 1 ||
    plan.files.length > MAX_COUNT - 1 ||
    !Array.isArray(plan.diagnostics)
  )
    throw Error('Invalid Engine Lesson Stage 6 result');
  const entries = [];
  const seen = new Set();
  const owners = plan.sectionOwners;
  for (const file of plan.files) {
    const filename = file?.path;
    if (
      !typedPath(filename, meta.identity, owners, file.kind) ||
      seen.has(filename) ||
      filename === meta.identity.source ||
      !['typescript', 'markdown', 'specification', 'code'].includes(file.kind) ||
      typeof file.content !== 'string'
    )
      throw Error('Duplicate, unsupported or out-of-scope Engine Lesson file: ' + filename);
    seen.add(filename);
    safeTarget(root, filename);
    if (tracked.has(filename) || fs.existsSync(path.join(root, filename)))
      throw Error('Existing Lesson source collision: ' + filename);
    const contents = Buffer.from(file.content, 'utf8');
    entries.push(asEntry(filename, 'create', contents, file.kind));
  }
  assertOutputPathInventory(seen);
  assertSectionOwners(owners, seen, meta.identity);
  assertSceneScaffoldPaths(seen, meta.identity);
  if (!seen.has(plan.materializedPath) || !tracked.has(meta.identity.source) || gitBlob(original) !== meta.sourceBlob)
    throw Error('Expected pinned Lesson draft deletion and canonical index.ts creation');
  entries.push(asEntry(meta.identity.source, 'delete', original, 'typescript'));
  entries.sort((a, b) => a.path.localeCompare(b.path));
  const manifest = {
    version: 3,
    meta,
    sourceSha256: digest(original),
    publishable: false,
    sectionOwners: [...owners],
    diagnostics: plan.diagnostics,
    entries,
  };
  verifyTypedManifest(manifest, meta, root, tracked, original);
  return manifest;
}

export function verifyTypedManifest(manifest, meta, root, tracked, original) {
  if (
    manifest?.version !== 3 ||
    !matchingSnapshot(manifest.meta || {}, meta) ||
    manifest.meta?.actor !== meta.actor ||
    manifest.meta?.operation !== 'lesson-stage6' ||
    manifest.publishable !== false ||
    !Array.isArray(manifest.sectionOwners) ||
    manifest.sourceSha256 !== digest(original) ||
    !Array.isArray(manifest.diagnostics) ||
    manifest.diagnostics.length > MAX_COUNT ||
    !Array.isArray(manifest.entries) ||
    manifest.entries.length < 3 ||
    manifest.entries.length > MAX_COUNT
  )
    throw Error('Typed Lesson artifact failed immutable source attestation');
  let total = 0,
    source = false,
    index = false;
  const seen = new Set();
  for (const entry of manifest.entries) {
    if (
      !entry ||
      !typedPath(entry.path, meta.identity, manifest.sectionOwners, entry.kind) ||
      seen.has(entry.path) ||
      typeof entry.data !== 'string' ||
      entry.data.length > MAX_SINGLE * 1.4 + 16 ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(entry.data) ||
      !hash.test(entry.sha256 || '')
    )
      throw Error('Unsafe/duplicate Lesson Stage 6 manifest entry');
    seen.add(entry.path);
    const bytes = Buffer.from(entry.data, 'base64');
    total += bytes.length;
    if (
      !bytes.length ||
      bytes.length > MAX_SINGLE ||
      total > MAX_TOTAL ||
      bytes.toString('base64') !== entry.data ||
      digest(bytes) !== entry.sha256 ||
      !Buffer.from(bytes.toString('utf8'), 'utf8').equals(bytes)
    )
      throw Error('Typed Lesson artifact changed bytes, hash or size: ' + entry.path);
    safeTarget(root, entry.path);
    if (entry.path === meta.identity.source) {
      if (entry.action !== 'delete' || !tracked.has(entry.path) || !bytes.equals(original))
        throw Error('Expected exact pinned Lesson draft deletion');
      source = true;
    } else {
      if (entry.action !== 'create' || tracked.has(entry.path) || fs.existsSync(path.join(root, entry.path)))
        throw Error('Typed Lesson cannot clobber existing authored source: ' + entry.path);
      if (entry.path === meta.identity.folder + '/index.ts') index = true;
    }
  }
  assertOutputPathInventory(seen);
  assertSectionOwners(manifest.sectionOwners, seen, meta.identity);
  assertSceneScaffoldPaths(seen, meta.identity);
  if (!source || !index) throw Error('Incomplete typed Lesson draft deletion/index creation pair');
  return manifest.entries.length;
}

export function readTypedReport() {
  const filename = process.env.LESSON_TYPED_REPORT;
  const expected = process.env.LESSON_TYPED_REPORT_SHA256;
  if (
    !filename ||
    !fs.existsSync(filename) ||
    !fs.lstatSync(filename).isFile() ||
    fs.statSync(filename).size > 36 * 1024 * 1024 ||
    !hash.test(expected || '')
  )
    throw Error('Missing or invalid attested typed Lesson artifact');
  const bytes = fs.readFileSync(filename);
  if (digest(bytes) !== expected) throw Error('Typed Lesson artifact SHA256 attestation mismatch');
  return JSON.parse(bytes.toString('utf8'));
}

export async function analyze(root, meta) {
  // Resolve already authorized the actor and sealed the exact PR HEAD/source.
  // Analysis is intentionally credential-free: the publisher reauthorizes the
  // live actor/branch immediately before the single non-force Git transaction.
  if (process.env.GH_TOKEN || process.env.GITHUB_TOKEN)
    throw Error('Lesson analysis must not receive GitHub credentials');
  const tracked = indexed(root, meta.identity.pkg);
  const original = sourceBytes(root, meta);
  if (!tracked.has(meta.identity.source)) throw Error('Stage 2 must be committed in the pinned PR');
  if (tracked.has(meta.identity.folder + '/index.ts')) throw Error('Lesson Stage 6 already materialized; no overwrite');
  const { executeTrustedDraft } = await import('../directMaterialization/trusted-draft.mjs');
  const source = { sourcePath: meta.identity.source, sourceBlobSha: meta.sourceBlob, sourceCommitSha: meta.head };
  const sourceText = original.toString('utf8');
  const { plan } = executeTrustedDraft({
    operation: 'lesson-stage6',
    source,
    sourceText,
    trustedRoot: ROOT,
    options: {
      source,
      sourceText,
      verifySourceInput: (_input, pinned, text) =>
        pinned.sourcePath === source.sourcePath &&
        pinned.sourceBlobSha === source.sourceBlobSha &&
        pinned.sourceCommitSha === source.sourceCommitSha &&
        text === sourceText,
    },
  });
  const manifest = typedManifest(plan, meta, original, tracked, root);
  const filename = process.env.LESSON_TYPED_REPORT;
  if (!filename) throw Error('LESSON_TYPED_REPORT is required');
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  const bytes = Buffer.from(JSON.stringify(manifest));
  fs.writeFileSync(filename, bytes, { flag: 'wx' });
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'report_sha256=' + digest(bytes) + '\n');
  report(
    'Typed Lesson Stage 6.1 analyzed ' +
      manifest.entries.length +
      ' file operations from pinned HEAD ' +
      meta.head +
      '; generated source remains nonpublishable pending separate gates',
  );
}

export async function publish(root, meta) {
  await fresh(meta);
  const original = sourceBytes(root, meta);
  const tracked = indexed(root, meta.identity.pkg);
  const manifest = readTypedReport();
  const count = verifyTypedManifest(manifest, meta, root, tracked, original);
  if (git(root, ['status', '--porcelain=v1', '--untracked-files=all'])) throw Error('Publisher checkout must be clean');
  const head = await github('git/commits/' + meta.head);
  if (!sha.test(head?.tree?.sha || '')) throw Error('Missing pinned Git tree for Lesson commit');
  const tree = await github('git/trees', 'POST', {
    base_tree: head.tree.sha,
    tree: manifest.entries.map(entry => ({
      path: entry.path,
      mode: '100644',
      type: 'blob',
      ...(entry.action === 'delete' ? { sha: null } : { content: Buffer.from(entry.data, 'base64').toString('utf8') }),
    })),
  });
  if (!sha.test(tree?.sha || '')) throw Error('Unable to create trusted Lesson Git tree');
  const commit = await github('git/commits', 'POST', {
    message:
      'Materialize typed Lesson ' +
      meta.identity.id +
      '\n\nLesson-PR: #' +
      meta.number +
      '\nLesson-Source-Commit: ' +
      meta.head +
      '\nLesson-Source-Blob: ' +
      meta.sourceBlob,
    tree: tree.sha,
    parents: [meta.head],
  });
  if (!sha.test(commit?.sha || '')) throw Error('Unable to create typed Lesson commit');
  // Strict recheck immediately before the non-force branch reference lease.
  await fresh(meta);
  const updated = await github('git/refs/heads/' + meta.branch, 'PATCH', { sha: commit.sha, force: false });
  if (updated?.object?.sha !== commit.sha) throw Error('Lesson branch did not advance to exact commit');
  report(
    'Committed typed Lesson Stage 6.1 (' +
      count +
      ' operations) to PR #' +
      meta.number +
      ', commit ' +
      commit.sha +
      '. Stages 6.2/6.3, banks, translation and publication remain separate.',
  );
}

async function main() {
  const op = process.argv[2];
  if (process.argv.length !== 3 || !['analyze', 'publish'].includes(op))
    throw Error('Usage: lesson-typed-materialization.mjs analyze|publish');
  const meta = typedMeta();
  const root = checkedTypedRoot(meta);
  if (op === 'analyze') await analyze(root, meta);
  else await publish(root, meta);
}
if (process.argv[1]?.endsWith('/lesson-typed-materialization.mjs')) {
  main().catch(error => {
    report('Typed Lesson Stage 6 denied: ' + String(error.message ?? error));
    process.exitCode = 1;
  });
}
