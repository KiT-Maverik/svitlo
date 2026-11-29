/**
 * @fileoverview Dependency-free, generic generated-source path constraints.
 * Entity gates MUST bind trusted owner roots separately; a path passing this
 * lexical check is not, by itself, evidence that a materializer emitted it.
 * No child materializer filename list belongs in this boundary.
 */
const segment = /^[A-Za-z][A-Za-z0-9]*$/;
const leaf = /^[A-Za-z][A-Za-z0-9]*(?:[.-][A-Za-z0-9]+)*\.[A-Za-z0-9]+$/;
const forbidden = new Set(['__proto__', 'prototype', 'constructor', 'draft.ts', 'stub.ts', 'review.ts']);
const kinds = new Set(['typescript', 'markdown', 'specification', 'code']);

/** True only for a canonical, bounded relative path inside a trusted owner. */
export function safeOwnedSourceFile(relative, kind, maxDepth = 24) {
  if (
    typeof relative !== 'string' ||
    relative.length < 3 ||
    relative.length > 420 ||
    typeof kind !== 'string' ||
    !kinds.has(kind) ||
    relative.includes('\\') ||
    relative.includes('//') ||
    relative.includes('%') ||
    relative.includes('\0') ||
    relative.startsWith('/') ||
    !Number.isSafeInteger(maxDepth) ||
    maxDepth < 1
  )
    return false;
  const parts = relative.split('/');
  if (parts.length > maxDepth || parts.some(p => !p || p.length > 80 || forbidden.has(p.toLowerCase()))) return false;
  const name = parts.pop();
  if (parts.some(p => !segment.test(p) || p.length > 64) || !leaf.test(name)) return false;
  if (kind === 'typescript') return /\.tsx?$/.test(name);
  if (kind === 'markdown' || kind === 'specification') return /\.md$/.test(name);
  // 'code' means an inert file emitted by a trusted child renderer, not a
  // particular stem or Code language. Its canonical basename/extension and
  // owner path are bounded above; the manifest seals the actual kind/bytes.
  // Cross-root Scene CSS still requires its independent six-file grant.
  return /^[A-Za-z][A-Za-z0-9]*\.[A-Za-z0-9]{1,16}$/.test(name);
}

/** Prevent portable filesystem name collisions and file/ancestor collisions. */
export function assertOutputPathInventory(paths) {
  const names = new Set();
  const all = [];
  for (const filename of paths) {
    if (typeof filename !== 'string') throw Error('Invalid generated source path');
    const folded = filename.toLowerCase();
    if (names.has(folded)) throw Error('Duplicate or case-colliding generated source path: ' + filename);
    names.add(folded);
    all.push(folded);
  }
  for (const filename of all) {
    const parts = filename.split('/');
    for (let i = 1; i < parts.length; i++) {
      if (names.has(parts.slice(0, i).join('/'))) throw Error('Generated source file/directory collision: ' + filename);
    }
  }
}
