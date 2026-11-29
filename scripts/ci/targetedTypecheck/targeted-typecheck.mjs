#!/usr/bin/env node
/**
 * @fileoverview Semantic TypeScript diagnostics on changed Draft PR source files.
 * Preserve owning tsconfig and imported types; do not check unrelated lessons.
 * This is not the trusted Lesson AST/Zod reader or a source materializer.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

import { changedFileStatuses } from '../prDiff/changed-files.mjs';
import { discoverWorkspaces } from '../../runWorkspaceScript/run-workspace-script.mjs';
import { shouldBuildDependency } from '../workspaceTypecheck/workspace-typecheck.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const sourcePattern = /\.(?:ts|tsx|mts|cts)$/;

/**
 * A Git deletion is not a compilation root. Missing added/modified sources
 * still fail closed rather than being mistaken for deleted files.
 */
export function selectLiveChangedTypeScript(changes, checkoutRoot = root) {
  const live = [];
  const deleted = [];
  const missing = [];
  for (const { status, path: file } of changes) {
    if (!sourcePattern.test(file)) continue;
    if (status === 'D') {
      deleted.push(file);
    } else if (!fs.existsSync(path.join(checkoutRoot, file))) {
      missing.push(file + ': changed (' + status + ') TypeScript source missing from HEAD checkout');
    } else {
      live.push(file);
    }
  }
  return { live, deleted, missing };
}

export function selectChangedTypeScript(changed, workspaces) {
  const selected = new Map();
  const unsupported = [];
  for (const file of changed) {
    if (!sourcePattern.test(file)) continue;
    const pkg = workspaces
      .filter(workspace => file.startsWith(workspace.path + '/'))
      .sort((a, b) => b.path.length - a.path.length)[0];
    if (!pkg) {
      unsupported.push(file + ': no owning TypeScript workspace');
      continue;
    }
    if (!pkg.scripts?.['code:check:types']) {
      unsupported.push(file + ': owning workspace has no TypeScript check');
      continue;
    }
    if (!selected.has(pkg.name)) selected.set(pkg.name, { pkg, files: [] });
    selected.get(pkg.name).files.push(file);
  }
  return { selected, unsupported };
}

function requireSuccess(command, args, environment = process.env) {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit', shell: false, env: environment });
  if (result.error || result.status !== 0) {
    throw Error(command + ' ' + args.join(' ') + ' failed: ' + (result.error?.message ?? result.status));
  }
}

function buildDependencies(pkg, workspaces, built, stack = new Set()) {
  if (stack.has(pkg.name)) throw Error('Circular workspace dependency: ' + pkg.name);
  const byName = new Map(workspaces.map(workspace => [workspace.name, workspace]));
  const next = new Set([...stack, pkg.name]);
  for (const name of Object.keys(pkg.dependencies || {})) {
    const dependency = byName.get(name);
    if (!dependency) continue;
    buildDependencies(dependency, workspaces, built, next);
    if (shouldBuildDependency(pkg, dependency) && !built.has(name)) {
      requireSuccess('npm', ['run', 'package:build', '--workspace', name]);
      built.add(name);
    }
  }
}

function format(diagnostics) {
  return ts.formatDiagnosticsWithColorAndContext(diagnostics, {
    getCanonicalFileName: filename => filename,
    getCurrentDirectory: () => root,
    getNewLine: () => '\n',
  });
}

export function workspaceTypeScriptProjects(pkg) {
  const script = pkg.scripts?.['code:check:types'] ?? '';
  const explicit = [...script.matchAll(/\btsc\s+-p\s+([^\s&]+)/g)].map(match => match[1].replace(/^['"]|['"]$/g, ''));
  return [...new Set(explicit.length ? explicit : ['tsconfig.json'])];
}

export function typecheckChangedFiles(pkg, files, workspaceRoot = root) {
  const inputs = files.map(file => path.resolve(workspaceRoot, file));
  const covered = new Set();
  const projects = workspaceTypeScriptProjects(pkg);
  const allDiagnostics = [];

  for (const configName of projects) {
    const tsconfig = path.join(workspaceRoot, pkg.path, configName);
    if (!fs.existsSync(tsconfig)) throw Error(pkg.name + ' has no TypeScript project: ' + tsconfig);
    const raw = ts.readConfigFile(tsconfig, ts.sys.readFile);
    if (raw.error) throw Error(format([raw.error]));
    const parsed = ts.parseJsonConfigFileContent(raw.config, ts.sys, path.dirname(tsconfig), undefined, tsconfig);
    if (parsed.errors.length) throw Error(format(parsed.errors));

    const included = new Set(parsed.fileNames.map(file => path.resolve(file)));
    const roots = inputs.filter(file => included.has(file));
    if (!roots.length) continue;

    roots.forEach(file => covered.add(file));
    const supportDeclarations = parsed.fileNames.filter(file => /\.d\.(?:ts|mts|cts)$/.test(file));
    const rootNames = [...new Set([...roots, ...supportDeclarations])];
    const options = {
      ...parsed.options,
      incremental: false,
      composite: false,
      tsBuildInfoFile: undefined,
      noEmit: true,
    };
    const program = ts.createProgram({ rootNames, options, projectReferences: parsed.projectReferences });
    allDiagnostics.push(...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics());

    for (const file of roots) {
      const source = program.getSourceFile(file);
      if (!source) throw Error('Cannot load selected TypeScript source: ' + file);
      allDiagnostics.push(...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source));
    }
    console.log(pkg.name + ' (' + configName + '): ' + roots.length + ' changed source file(s) checked');
  }

  const excluded = inputs.filter(file => !covered.has(file));
  if (excluded.length)
    throw Error(
      'Changed source is excluded from all configured TypeScript projects in ' + pkg.name + ': ' + excluded.join(', '),
    );
  if (allDiagnostics.length) throw Error(format(allDiagnostics));
}

export function environmentForTargetedWorkspace(pkg, environment = process.env) {
  return pkg.name === '@svitlo/web' && environment.SVITLO_WEB_TEST_SELECTION
    ? { ...environment, SVITLO_TEXTBOOK: environment.SVITLO_WEB_TEST_SELECTION }
    : environment;
}

function prepareWorkspaceTypecheck(pkg) {
  const environment = environmentForTargetedWorkspace(pkg);
  if (pkg.scripts?.['precode:check:types']) {
    requireSuccess('npm', ['run', 'precode:check:types', '--workspace', pkg.name], environment);
  }
  if (/\bnext typegen\b/.test(pkg.scripts?.['code:check:types'] ?? '')) {
    requireSuccess('npm', ['exec', '--workspace', pkg.name, '--', 'next', 'typegen'], environment);
  }
}

export function run(base, head, { checkoutRoot = root } = {}) {
  // Test fixtures can exercise the exact CLI run path with real Git SHAs.
  // The production CLI always uses the checkout containing this script.
  const changes = changedFileStatuses(base, head, checkoutRoot);
  const workspaces = discoverWorkspaces(checkoutRoot);
  const { live, deleted, missing } = selectLiveChangedTypeScript(changes, checkoutRoot);
  const { selected, unsupported } = selectChangedTypeScript(live, workspaces);
  unsupported.push(...missing);
  if (deleted.length) console.log('Skipped ' + deleted.length + ' Git-deleted TypeScript source(s).');
  if (unsupported.length) throw Error('Targeted check cannot safely cover:\n' + unsupported.join('\n'));
  if (!selected.size) {
    console.log('No applicable live TypeScript roots; targeted check has no source diagnostics.');
    return;
  }
  const built = new Set();
  let failures = 0;
  for (const { pkg, files } of selected.values()) {
    try {
      buildDependencies(pkg, workspaces, built);
      prepareWorkspaceTypecheck(pkg);
      typecheckChangedFiles(pkg, files, checkoutRoot);
    } catch (error) {
      failures++;
      console.error(pkg.name + ': ' + (error?.stack ?? error));
    }
  }
  if (failures) throw Error(failures + ' workspace(s) had targeted TypeScript failures');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 4) throw Error('Usage: targeted-typecheck.mjs BASE_SHA HEAD_SHA');
    run(process.argv[2], process.argv[3]);
  } catch (error) {
    console.error(error?.stack ?? error);
    process.exitCode = 1;
  }
}
