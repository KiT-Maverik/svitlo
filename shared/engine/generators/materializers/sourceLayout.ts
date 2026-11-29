import { posix } from 'node:path';

/**
 * Flatten a child only when its actual output inventory consists of exactly
 * one TypeScript module. Supporting Markdown, code, media and nested files
 * remain in their original owned directory.
 */
export function flattenSingleSourceModule<
  T extends { files: { path: string; content: string; kind: string }[]; diagnostics: { path: string }[] },
>(result: T, directory: string): T {
  if (!directory || result.files.length !== 1) return result;
  const [file] = result.files;
  const original = directory + '/index.ts';
  if (file.path !== original || file.kind !== 'typescript') return result;
  const target = directory + '.ts';
  // Relocation changes resolution of every relative module reference. Only
  // rewrite the intentionally supported one-line static imports; keep the
  // original index.ts when a relative export, side-effect/multiline/dynamic
  // import, URL or string literal could be affected. Never silently relocate
  // a source whose relative references were not all accounted for.
  const supportedImport = /^(import\s+(?:type\s+)?[^\r\n]*?\sfrom\s*)(["'])(\.\.?\/[^"'\r\n]+)\2/gm;
  const relativeLiterals = [...file.content.matchAll(/(['"`])\.\.?\/[^'"`\r\n]*\1/g)];
  const supported = [...file.content.matchAll(supportedImport)];
  if (
    relativeLiterals.length !== supported.length ||
    /\b(?:import|require)\s*\(/.test(file.content)
  ) return result;
  const content = file.content.replace(
    supportedImport,
    (_match, before: string, quote: string, modulePath: string) => {
      const absolute = posix.normalize(posix.join(posix.dirname(original), modulePath));
      const relative = posix.relative(posix.dirname(target), absolute);
      return before + quote + (relative.startsWith('.') ? relative : './' + relative) + quote;
    },
  );
  return {
    ...result,
    files: [{ ...file, path: target, content }],
    diagnostics: result.diagnostics.map(item => (item.path === original ? { ...item, path: target } : item)),
  } as T;
}

/** A child owns exactly its flat .ts module OR files inside its named folder. */
export function assertChildSourceOwnership(
  files: readonly { path: string }[],
  directory: string,
  owner: string,
): void {
  const segments = directory.split('/');
  if (
    !directory ||
    segments.some(segment => !/^[A-Za-z][A-Za-z0-9]*$/.test(segment) || ['constructor', 'prototype', '__proto__'].includes(segment))
  ) throw new Error(owner + ': unsafe child source owner ' + directory);
  if (!files.length) throw new Error(owner + ': child emitted no source');
  let flat = false;
  let nested = false;
  for (const file of files) {
    if (file.path === directory + '.ts') flat = true;
    else if (
      typeof file.path === 'string' &&
      file.path.startsWith(directory + '/') &&
      file.path.split('/').every(part => part !== '.' && part !== '..' && part !== '')
    ) nested = true;
    else throw new Error(owner + ': child emitted a file outside its owned directory: ' + String(file.path));
  }
  if (flat && nested) throw new Error(owner + ': child emitted conflicting flat and directory layouts');
}
