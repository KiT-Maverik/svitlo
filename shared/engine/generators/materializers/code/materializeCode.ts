/**
 * Concrete Code source materializer. Returns a deterministic create-only
 * *plan*: parent #775 owns path joining, preflight, symlink checks and writes.
 * This is not a Props/JSON publisher, and never executes the YAML builder.
 */
import { deepStrict_Schema } from '#schemas';

import { validateReplacementVariables } from '../../../configurators/contentBlocks/_shared__contentBlocks';
import {
  code_Config_Schema,
  type ContentBlock_Code_Config,
} from '../../../configurators/contentBlocks/primitive/defineCode';
import { renderBlockerTodo } from '../renderBlockerTodo.mjs';

/** Derived from the real Config contract: every nested object rejects unknown fields. */
const strictCodeConfigSchema = deepStrict_Schema(code_Config_Schema);

export type CodeDraftConfig = Pick<ContentBlock_Code_Config, 'id' | 'slug' | 'type'> & {
  params?: Partial<ContentBlock_Code_Config['params']>;
  locale?: Partial<ContentBlock_Code_Config['locale']>;
};

export interface CodeMaterializationOptions {
  documentLanguage: string;
  plannedLanguages?: readonly string[];
  /** Relative module specifier for the parent-owned source-only languages.ts. */
  languagesImport?: string;
  /** Node directory, relative to the enclosing authored entity root. */
  directory?: string;
  /** Authoring-only notes, never passed to the final defineCode call. */
  production?: Readonly<Record<string, unknown>>;
}

type SourceFile = { path: string; content: string; kind: 'typescript' | 'markdown' | 'code' | 'specification' };
type Diagnostic = { path: string; code: string; message: string; severity: 'warning' };
const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
const languagePattern = /^[a-z]{2}(?:-[A-Z]{2})?$/;
const slugPattern = /^[A-Za-z][A-Za-z0-9]*$/;
const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const nilUuid = '00000000-0000-0000-0000-000000000000';
const reserved = new Set([
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'debugger',
  'default',
  'delete',
  'do',
  'else',
  'enum',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'function',
  'if',
  'import',
  'in',
  'instanceof',
  'new',
  'null',
  'return',
  'super',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'typeof',
  'var',
  'void',
  'while',
  'with',
  'yield',
  'let',
  'static',
  'content',
  'section',
  'languages',
]);

/** Locale-keyed dictionaries are the only dictionaries eligible for pruning. */
function sourceOnly(value: unknown, language: string, path: string): unknown {
  if (Array.isArray(value)) return value.map((item, index) => sourceOnly(item, language, path + '[' + index + ']'));
  if (!isRecord(value)) return value;
  const keys = Object.keys(value);
  if (keys.some(key => languagePattern.test(key))) {
    if (!keys.every(key => languagePattern.test(key))) throw new Error(path + ': mixed locale and non-locale keys');
    return Object.hasOwn(value, language)
      ? { [language]: sourceOnly(value[language], language, path + '.' + language) }
      : {};
  }
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, sourceOnly(item, language, path + '.' + key)]),
  );
}

/** Render authored values as TS, treating only explicit reader paths as expressions. */
function printValue(value: unknown, expressions: Readonly<Record<string, string>>, path = ''): string {
  if (Object.hasOwn(expressions, path)) return expressions[path];
  if (Array.isArray(value))
    return '[' + value.map((item, index) => printValue(item, expressions, path + '[' + index + ']')).join(', ') + ']';
  if (isRecord(value)) {
    const entries = Object.entries(value).filter(([, item]) => item !== undefined);
    return entries.length
      ? '{\n' +
          entries
            .map(
              ([key, item]) =>
                '  ' + JSON.stringify(key) + ': ' + printValue(item, expressions, path ? path + '.' + key : key),
            )
            .join(',\n') +
          '\n}'
      : '{}';
  }
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'boolean' ||
    (typeof value === 'number' && Number.isFinite(value))
  )
    return JSON.stringify(value);
  throw new Error('$.config.' + path + ': non-JSON source value cannot be materialized');
}

export function materializeCode(config: CodeDraftConfig, options: CodeMaterializationOptions) {
  if (config.type !== 'code') throw new Error('$.config.type: expected code');
  if (typeof config.id !== 'string' || !uuidPattern.test(config.id) || config.id === nilUuid)
    throw new Error('$.config.id: immutable, non-nil UUID is required');
  if (
    typeof config.slug !== 'string' ||
    !slugPattern.test(config.slug) ||
    config.slug === '__proto__' ||
    config.slug === 'constructor'
  )
    throw new Error('$.config.slug: unsafe or missing slug');
  const language = options.documentLanguage;
  if (!languagePattern.test(language)) throw new Error('$.production.documentLanguage: invalid source language');
  const planned = options.plannedLanguages ?? [language];
  if (
    !planned.length ||
    new Set(planned).size !== planned.length ||
    !planned.every(item => languagePattern.test(item)) ||
    !planned.includes(language)
  )
    throw new Error('$.production.plannedLanguages: invalid list or missing source language');
  const directory = options.directory ?? '';
  if (
    directory &&
    (directory.startsWith('/') ||
      directory.split('/').some(part => !/^[A-Za-z0-9_-]+$/.test(part) || part === '.' || part === '..'))
  )
    throw new Error('directory: unsafe output path');
  if (directory && !options.languagesImport)
    throw new Error('languagesImport: nested materializers require an explicit root languages module');
  const languagesImport = options.languagesImport ?? './languages';
  if (
    !(
      /^(?:\.\/|\.\.\/)[A-Za-z0-9./_-]+$/.test(languagesImport) ||
      /^#[A-Za-z0-9/_-]+$/.test(languagesImport) ||
      /^@svitlo\/[A-Za-z0-9/_-]+$/.test(languagesImport)
    ) ||
    languagesImport.includes('\\')
  )
    throw new Error('languagesImport: expected relative module specifier');
  const allowed = new Set(['id', 'slug', 'type', 'params', 'locale']);
  for (const key of Object.keys(config)) {
    if (!allowed.has(key)) throw new Error('$.config.' + key + ': unexpected code Config field');
  }
  const fields: Record<string, unknown> = {
    id: config.id,
    slug: config.slug,
    type: config.type,
    params: config.params ?? {},
    locale: config.locale === undefined ? {} : sourceOnly(config.locale, language, '$.config.locale'),
  };
  const files: SourceFile[] = [];
  const diagnostics: Diagnostic[] = [];
  const blockers: string[] = [];
  const expressions: Record<string, string> = {};
  const imports = ['defineCode'];
  function block(field: string, code: string, instruction: string): void {
    blockers.push(renderBlockerTodo(instruction + ' for code ' + config.id + '.'));
    diagnostics.push({ path: '$.config.' + field, code, message: instruction, severity: 'warning' });
  }
  function requireCopy(field: string, description: string): void {
    const locale = isRecord(fields.locale) ? fields.locale : {};
    const value = locale[field];
    if (
      value === undefined ||
      value === null ||
      (typeof value === 'string' && !value.trim()) ||
      (isRecord(value) && (!Object.keys(value).length || value[language] === undefined))
    ) {
      block('locale.' + field, 'pending-copy', 'Supply ' + description);
    }
  }
  function requireMedia(field: string, ext: string): void {
    const locale = isRecord(fields.locale) ? fields.locale : {};
    const prior = locale[field];
    const missing =
      prior === undefined ||
      prior === null ||
      (isRecord(prior) && (Object.keys(prior).length === 0 || prior[language] === undefined));
    const placeholder = nilUuid + '.' + ext;
    if (missing) {
      locale[field] =
        isRecord(config.locale) && isRecord((config.locale as Record<string, unknown>)[field])
          ? { [language]: placeholder }
          : placeholder;
    }
    const current = locale[field];
    if (missing || current === placeholder || (isRecord(current) && current[language] === placeholder)) {
      blockers.push('// TODO(asset): Replace ' + field + ' reserved Nil UUID with a verified ' + ext + ' asset.');
      block(
        'locale.' + field,
        'pending-media',
        'Supply verified ' + field + ' asset (reserved Nil UUID is not an asset)',
      );
    }
    fields.locale = locale;
  }
  if (planned.length > 1) {
    blockers.push(
      renderBlockerTodo(
        'Restore reviewed languages ' + JSON.stringify(planned) + ' after approved translations and verified coverage.',
      ),
    );
    diagnostics.push({
      path: '$.production.plannedLanguages',
      code: 'pending-locales',
      message: 'Only the original source language is materialized',
      severity: 'warning',
    });
  }

  const params = isRecord(fields.params) ? fields.params : {};
  const code = params.codeAsText;
  const lang = params.language;
  const extensions: Readonly<Record<string, string>> = {
    typescript: 'ts',
    ts: 'ts',
    tsx: 'tsx',
    javascript: 'js',
    js: 'js',
    jsx: 'jsx',
    python: 'py',
    py: 'py',
    html: 'html',
    css: 'css',
    scss: 'scss',
    json: 'json',
    yaml: 'yaml',
    yml: 'yml',
    bash: 'sh',
    shell: 'sh',
    sh: 'sh',
    sql: 'sql',
    java: 'java',
    kotlin: 'kt',
    swift: 'swift',
    rust: 'rs',
    go: 'go',
    c: 'c',
    cpp: 'cpp',
    csharp: 'cs',
    cs: 'cs',
    php: 'php',
    ruby: 'rb',
    rb: 'rb',
    dart: 'dart',
    xml: 'xml',
    markdown: 'md',
    md: 'md',
  };
  if (typeof code === 'string' && code.trim()) {
    const ext = typeof lang === 'string' ? extensions[lang.toLowerCase()] : undefined;
    if (!ext) throw new Error('$.config.params.language: unsupported Code language: ' + String(lang));
    const locale = isRecord(fields.locale) ? fields.locale : {};
    const replacements = isRecord(locale.variables)
      ? (locale.variables as Readonly<Record<string, string | object>>)
      : undefined;
    const errors = validateReplacementVariables(code, replacements, 'Code template');
    if (errors.length) throw new Error('$.config.params.codeAsText: ' + errors.join('; '));
    files.push({ path: 'code.' + ext, content: code, kind: 'code' });
    expressions['params.codeAsText'] = 'readCodeSource(import.meta.url, ' + JSON.stringify(ext) + ')';
    imports.push('readCodeSource');
  } else if (code === undefined) {
    block('params.codeAsText', 'pending-code', 'Supply reviewed source Code file');
  } else {
    throw new Error('$.config.params.codeAsText: empty or invalid authored Code source');
  }

  // The returned index.ts must satisfy the *actual* defineCode Config type.
  // A TODO cannot make a missing required field type-valid. Refuse to emit
  // executable source until reviewed mandatory fields exist. Media's reserved
  // Nil UUID filename is the single explicitly permitted pending Config value.
  const incomplete = diagnostics.filter(item => item.code !== 'pending-locales' && item.code !== 'pending-media');
  if (incomplete.length) {
    throw new Error(
      'Cannot materialize type-valid Code Config (TODO (BLOCKER)): ' +
        incomplete.map(item => item.path + ': ' + item.message).join('; '),
    );
  }
  // Parse using the canonical Config contract with strict nested object
  // boundaries. Unlike a deep-equality comparison, this rejects unknown keys
  // without mistaking valid object prototypes or schema normalization for
  // unsupported authoring. Never publish the unvalidated source object.
  const checked = strictCodeConfigSchema.safeParse(fields);
  if (!checked.success) {
    const issues = checked.error.issues.flatMap(issue => {
      const location =
        '$.config' +
        issue.path.map(part => (typeof part === 'number' ? '[' + part + ']' : '.' + String(part))).join('');
      return issue.code === 'unrecognized_keys'
        ? issue.keys.map(key => location + '.' + key + ': ' + issue.message)
        : [location + ': ' + issue.message];
    });
    throw new Error('Cannot materialize type-valid Code Config (TODO (BLOCKER)): ' + issues.join('; '));
  }

  // Authored Code is already complete in Config/locale or the source payload.
  // Production/editorial notes are not a second specification artifact.
  if (options.production !== undefined && !isRecord(options.production))
    throw new Error('$.production: expected plain authoring notes');

  const name = reserved.has(config.slug) ? 'config_' + config.slug : config.slug;
  const source =
    'import { ' +
    [...new Set(imports)].join(', ') +
    " } from '@svitlo/engine/build';\n" +
    'import { languages } from ' +
    JSON.stringify(languagesImport) +
    ';\n\n' +
    (blockers.length ? blockers.join('\n') + '\n' : '') +
    'export const ' +
    name +
    ' = defineCode<' +
    JSON.stringify(config.slug) +
    ', typeof languages>(' +
    printValue(checked.data, expressions) +
    ');\n';
  files.unshift({ path: 'index.ts', content: source, kind: 'typescript' });
  return {
    exportName: name,
    files: files.map(file => ({ ...file, path: directory ? directory + '/' + file.path : file.path })),
    diagnostics,
  };
}
