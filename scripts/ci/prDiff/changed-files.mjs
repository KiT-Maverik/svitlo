/**
 * @fileoverview Compute PR impact from the merge-base rather than the
 * moving base tip; --no-renames preserves both old and new workspace paths.
 */
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = resolve(fileURLToPath(new URL('../../..', import.meta.url)));

export function changedFileStatuses(base, head, cwd = repository) {
  if (![base, head].every(sha => /^[a-f0-9]{40}$/.test(sha))) {
    throw new Error('BASE_SHA and HEAD_SHA must be 40-character SHA values');
  }
  // With -z, Git emits NUL-separated status/path pairs. --no-renames keeps
  // both old and new paths when a source moves between workspaces.
  const fields = execFileSync('git', ['diff', '--no-renames', '--name-status', '-z', base + '...' + head], { cwd })
    .toString('utf8')
    .split('\0');
  if (fields.at(-1) === '') fields.pop();
  if (fields.length % 2) throw Error('Malformed NUL-delimited Git status diff');
  const changes = [];
  for (let i = 0; i < fields.length; i += 2) {
    const [status, path] = fields.slice(i, i + 2);
    if (!/^[A-Z][0-9]*$/.test(status) || !path) throw Error('Malformed Git status diff entry');
    changes.push({ status, path });
  }
  return changes;
}

export function changedFiles(base, head, cwd = repository) {
  return changedFileStatuses(base, head, cwd).map(change => change.path);
}
