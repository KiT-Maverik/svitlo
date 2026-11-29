#!/usr/bin/env node
/**
 * Read-only, nonmaterializing Lesson editorial draft validation.
 *
 * Source comes from an exact Git commit blob; the trusted Engine Reader uses
 * TypeScript AST parsing, never import/require/eval of candidate authoring.
 * No Git writes, GitHub tokens, Stage approvals or asset publication.
 *
 * Ready PR: --changed BASE_SHA HEAD_SHA
 * Explicit Draft diagnostic: --file CANONICAL_LESSON_DRAFT_PATH --head SHA
 */
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import ts from 'typescript';

const require = createRequire(import.meta.url);
const uuid = '[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}';
const pathPattern = new RegExp('^content/[a-z][a-z0-9-]*/data/lessons/([a-f0-9])/(' + uuid + ')/draft\\.ts$');
const shaPattern = /^[0-9a-f]{40}$/;
const maxSourceSize = 4 * 1024 * 1024;
const acceptedStages = new Set(['LessonWorkflowStage1', 'LessonWorkflowStage2', 'CourseWorkflowLessonSeed']);

/** Only the Lesson-owned root draft is in this check's scope (not bank child drafts). */
export function isCanonicalLessonDraftPath(path) {
  const match = typeof path === 'string' ? pathPattern.exec(path) : null;
  return !!match && match[1] === match[2].at(-1);
}

function git(args, options = {}) {
  return execFileSync('git', args, { encoding: null, maxBuffer: 8 * 1024 * 1024, ...options });
}

/** Diff only named, canonical Lesson draft blobs in the current PR. */
export function changedLessonDraftPaths(base, head, exec = git) {
  if (!shaPattern.test(base) || !shaPattern.test(head)) throw Error('Expected 40-character base and head Git SHAs');
  const output = exec([
    'diff',
    '--no-renames',
    '--name-only',
    '--diff-filter=ACMR',
    '-z',
    base + '...' + head,
    '--',
    ':(glob)content/*/data/lessons/*/*/draft.ts',
  ]);
  return output.toString('utf8').split('\0').filter(Boolean).filter(isCanonicalLessonDraftPath).sort();
}

/** Read the git object at the precise requested revision, not the merge-ref worktree. */
export function exactSourceAtCommit(path, head, exec = git) {
  if (!isCanonicalLessonDraftPath(path)) throw Error('Unsafe/noncanonical Lesson draft path: ' + path);
  if (!shaPattern.test(head)) throw Error('Expected exact pinned source commit SHA');
  const raw = exec(['ls-tree', '-z', head, '--', path]).toString('utf8');
  const match = /^100644 blob ([a-f0-9]{40})\t([^\0]+)\0$/.exec(raw);
  if (!match || match[2] !== path) throw Error('Lesson draft is not a regular tracked file at ' + head);
  const bytes = exec(['cat-file', 'blob', match[1]]);
  if (!bytes.length || bytes.length > maxSourceSize || !Buffer.from(bytes.toString('utf8'), 'utf8').equals(bytes)) {
    throw Error('Lesson draft exceeds 4 MiB or has invalid UTF-8: ' + path);
  }
  return bytes.toString('utf8');
}

/** Detect only the literal type guard; the trusted reader will reject all executable syntax. */
export function authoredLessonStage(sourceText) {
  const source = ts.createSourceFile('draft.ts', sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const errors = source.parseDiagnostics ?? [];
  if (errors.length)
    throw Error('Malformed authored TypeScript: ' + ts.flattenDiagnosticMessageText(errors[0].messageText, '\n'));
  let root = source.statements.find(ts.isExportAssignment)?.expression;
  if (root && ts.isIdentifier(root) && root.text === 'draft') {
    const declaration = source.statements
      .filter(ts.isVariableStatement)
      .flatMap(statement => [...statement.declarationList.declarations])
      .find(item => ts.isIdentifier(item.name) && item.name.text === 'draft');
    root = declaration?.initializer;
  }
  while (root && ts.isParenthesizedExpression(root)) root = root.expression;
  if (
    !root ||
    !ts.isSatisfiesExpression(root) ||
    !ts.isTypeReferenceNode(root.type) ||
    !ts.isIdentifier(root.type.typeName) ||
    root.type.typeArguments?.length
  ) {
    throw Error('Lesson draft must export one object satisfying an explicit Stage 1/2 or Course seed type');
  }
  const stage = root.type.typeName.text;
  if (!acceptedStages.has(stage)) throw Error('Unsupported Lesson draft stage: ' + stage);
  return stage;
}

/** Fail-closed for Stage 1/2; never promote an intermediate source to final Stage 2. */
export function validateLessonEditorialSource(text, path, engine) {
  const stage = authoredLessonStage(text);
  if (stage === 'CourseWorkflowLessonSeed') {
    // A Course-originated seed is not yet Lesson Stage 1; it remains explicitly
    // outside this Lesson Stage 1/2 validator, never counted as validated.
    if (typeof engine.readLessonSeedSyntax !== 'function') throw Error('Trusted Course seed safety reader unavailable');
    engine.readLessonSeedSyntax(text);
    return { path, stage, skipped: true };
  }
  if (stage === 'LessonWorkflowStage1') {
    if (typeof engine.readLessonStage1Draft !== 'function') throw Error('Trusted Stage 1 reader unavailable');
    engine.readLessonStage1Draft(text);
  } else {
    if (typeof engine.readDeclarativeDraft !== 'function') throw Error('Trusted Stage 2 reader unavailable');
    engine.readDeclarativeDraft(text, 'lesson');
  }
  return { path, stage, skipped: false };
}

export function run(args, options = {}) {
  const exec = options.exec ?? git;
  const engine =
    options.engine ?? require(fileURLToPath(new URL('../../../shared/engine/dist/build.js', import.meta.url)));
  let paths, head;
  if (args[0] === '--changed' && args.length === 3) {
    [, , head] = args;
    paths = changedLessonDraftPaths(args[1], head, exec);
  } else if (args[0] === '--file' && args[2] === '--head' && args.length === 4) {
    paths = [args[1]];
    head = args[3];
  } else {
    throw Error('Usage: --changed BASE_SHA HEAD_SHA | --file LESSON_DRAFT_PATH --head HEAD_SHA');
  }

  let checked = 0,
    seeds = 0;
  for (const path of paths) {
    try {
      const result = validateLessonEditorialSource(exactSourceAtCommit(path, head, exec), path, engine);
      if (result.skipped) {
        seeds++;
        process.stdout.write('SKIP ' + path + ': CourseWorkflowLessonSeed is not Lesson Stage 1 or 2\n');
      } else {
        checked++;
        process.stdout.write('PASS ' + path + ' (' + result.stage + ', static Reader + Zod)\n');
      }
    } catch (error) {
      throw Error(path + ': ' + (error instanceof Error ? error.message : String(error)));
    }
  }
  process.stdout.write('Lesson drafts: ' + checked + ' validated, ' + seeds + ' Course seeds excluded\n');
  return { checked, seeds };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    run(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(
      'Lesson draft validation failed: ' + (error instanceof Error ? error.message : String(error)) + '\n',
    );
    process.exitCode = 1;
  }
}
