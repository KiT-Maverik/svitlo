import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve, sep } from 'node:path';
import test from 'node:test';
import { isDeepStrictEqual } from 'node:util';
import vm from 'node:vm';

import ts from 'typescript';

import { code_Config_Schema } from '../../../configurators/contentBlocks/primitive/defineCode/defineCode.schemas';
import { defineText } from '../../../configurators/contentBlocks/primitive/defineText/defineText';
import { defineLesson } from '../../../configurators/lessons/defineLesson/defineLesson';
import { defineContentSection } from '../../../configurators/sections/defineContentSection/defineContentSection';
import { episodeWorkflowStage2_Schema } from '../../../types/workflow/episodeWorkflow.types';
import {
  lessonWorkflowSection_Schema,
  lessonWorkflowStage2_Schema,
  type LessonWorkflowStage2,
  type LessonWorkflowStage2Section,
} from '../../../types/workflow/lessonWorkflow.types';
import { readDeclarativeDraft } from '../directMaterialization/readDeclarativeDraft';
import {
  assertLessonStage6ReleaseReady,
  materializeLessonStage6,
  materializeWorkflowSection,
} from './materializeStage6';

const id = (n: string) => '12345678-1234-4234-8234-1234567890' + n;
const folder = 'content/math/data/lessons/1/' + id('01') + '/';
const verifiedMathSkillId = '54f96aba-7db2-48bb-97ae-5ba2f3436095';
const assessment = {
  questionBankRequired: false,
  flashcardBankRequired: false,
  quizSectionRequired: false,
  flashcardsSectionRequired: false,
};
const valid = () => ({
  config: {
    type: 'lesson' as const,
    id: id('01'),
    slug: 'basics',
    skills: [verifiedMathSkillId],
    params: {
      quizRequiredForCompletion: false,
      sections: { allowNavigation: true, allowSkipping: true, showIndexes: true },
    },
    locale: { title: { en: 'Basics' } },
    children: ['introduction'],
    introduction: {
      config: {
        type: 'content' as const,
        id: id('02'),
        slug: 'introduction',
        params: {},
        locale: { title: { en: 'Introduction' }, navigationLabel: '1' },
        children: ['prompt'],
        prompt: {
          config: {
            id: id('03'),
            type: 'text' as const,
            slug: 'prompt',
            params: {},
            locale: { value: { en: 'Read and reflect' } },
          },
          production: { purpose: 'Introduce the source fact', specification: 'Preserve this guidance' },
        },
      },
      production: { purpose: 'First concept', specification: 'Reviewed sequence' },
    },
  },
  production: {
    languages: { document: 'en', planned: ['en'] },
    methodology: 'Source lesson methodology',
    objective: 'One observable learning outcome',
    depth: 'introductory',
    sequenceReason: 'Concept before practice',
    assessmentEvidence: 'Learner articulates the idea',
    assessment: { ...assessment },
  },
});
// The archived bytes represent the SAME authoring object as the evaluated
// fixture. The trusted adapter is responsible for independently checking
// this relationship when invoking the orchestrator.
const reviewedSkillLiteral = '"skills": [\n      "' + verifiedMathSkillId + '"\n    ]';
const reviewedStage2 = JSON.stringify(valid(), null, 2).replace(
  reviewedSkillLiteral,
  '"skills": [identify2dShapes.id]',
);
assert.notEqual(
  reviewedStage2,
  JSON.stringify(valid(), null, 2),
  'verified Stage 2 fixture uses a real imported Skill.id',
);
const stage2Source = [
  "import { identify2dShapes } from '#skillsData/geometry/figures/identify2dShapes';",
  "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
  'export const lessonStage2 = ' + reviewedStage2 + ' satisfies LessonWorkflowStage2;',
  '',
].join('\n');
const blobSha = (source: string) =>
  createHash('sha1')
    .update('blob ' + Buffer.byteLength(source) + '\0')
    .update(source)
    .digest('hex');
const reviewed = {
  sourcePath: folder + 'draft.ts',
  sourceBlobSha: blobSha(stage2Source),
  sourceCommitSha: '1'.repeat(40),
};
const options = {
  sourceText: stage2Source,
  source: reviewed,
  verifySourceInput: () => true,
};
function produce(value = valid(), config = options) {
  return materializeLessonStage6(value as unknown as LessonWorkflowStage2, config);
}
test('Stage 6 delegates an actual Lesson-shaped Code child without dropping its params or title', () => {
  const base = valid();
  const codeSource = 'type Ray = { blocked: boolean };\nconst clear: Ray = { blocked: false };\n';
  const input = {
    ...base,
    config: {
      ...base.config,
      introduction: {
        ...base.config.introduction,
        config: {
          ...base.config.introduction.config,
          children: ['prompt', 'rayCode'],
          rayCode: {
            config: {
              id: id('94'),
              slug: 'rayCode',
              type: 'code' as const,
              params: { language: 'typescript', codeAsText: codeSource },
              locale: { title: { en: 'Simplified direct-light model' } },
            },
            production: { purpose: 'Show a read-only shadow-ray comparison' },
          },
        },
      },
    },
  };
  const validation = lessonWorkflowStage2_Schema.safeParse(input);
  assert.equal(validation.success, true, validation.success ? '' : validation.error.message);

  const plan = produce(input);
  const codeFile = plan.files.find(file => file.path.endsWith('/rayCode/code.ts'));
  const indexFile = plan.files.find(file => file.path.endsWith('/rayCode/index.ts'));
  assert.ok(codeFile, 'nested Code source file is included in the Lesson Stage 6 plan');
  assert.ok(indexFile, 'nested Code Config module is included in the Lesson Stage 6 plan');
  assert.equal(codeFile.content, codeSource);
  assert.match(indexFile.content, /"language": "typescript"/);
  assert.match(indexFile.content, /"en": "Simplified direct-light model"/);
  assert.match(indexFile.content, /readCodeSource\(import\.meta\.url, "ts"\)/);
  assert.deepEqual(plan, produce(input), 'repeated Stage 6 plans are deterministic');
});

/**
 * Regression for #952 / #958. The trusted Reader parses inert TypeScript into
 * null-prototype child dictionaries, and Stage 2's dynamic children retain
 * those objects after the outer Zod parse. Previously the Code materializer
 * rejected the valid nested params via isDeepStrictEqual after its own Zod parse.
 */
test('trusted declarative Lesson Reader to Stage 6 materializes a faithful rayCode node', () => {
  const base = valid();
  const { introduction, ...root } = base.config;
  const { prompt, ...section } = introduction.config;
  assert.equal(prompt.config.type, 'text');
  // Retain the original Lesson #952 nested shape and real Code identity/title.
  // Keep the instructional code short so this regression tests the boundary,
  // not the independently reviewed learner-facing text.
  const codeSource = 'type Ray = { blocked: boolean };\nconst clear: Ray = { blocked: false };\n';
  const input = {
    config: {
      ...root,
      children: ['codeModel'],
      codeModel: {
        config: {
          ...section,
          type: 'codingTask' as const,
          slug: 'codeModel',
          children: ['rayCode'],
          rayCode: {
            config: {
              id: 'e806c429-5601-4d33-a000-00000000000d',
              slug: 'rayCode',
              type: 'code' as const,
              params: { language: 'typescript', codeAsText: codeSource },
              locale: { title: { en: 'Simplified direct-light model' } },
            },
            production: { purpose: 'Read-only direct-light comparison' },
          },
        },
        production: { purpose: 'Read the unobstructed and blocked ray model' },
      },
    },
    production: base.production,
  };
  const sourceText = [
    "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
    'export default ' + JSON.stringify(input, null, 2) + ' satisfies LessonWorkflowStage2;',
    '',
  ].join('\n');
  const parsed = readDeclarativeDraft(sourceText, 'lesson');
  const codeModel = (parsed.config as Record<string, unknown>).codeModel as {
    config: { rayCode: { config: { params: object; locale: object } } };
  };
  const parsedCode = codeModel.config.rayCode.config;
  assert.equal(Object.getPrototypeOf(parsedCode.params), null, 'Reader preserves inert dynamic-child params');
  const normalized = code_Config_Schema.safeParse(parsedCode);
  assert.equal(normalized.success, true, 'source Code is schema-valid');
  if (!normalized.success) throw new Error('Expected schema-valid Code');
  assert.equal(
    isDeepStrictEqual(normalized.data.params, parsedCode.params),
    false,
    'the old deep-equality guard rejected this real Reader-provided params object',
  );

  const source = {
    sourcePath: folder + 'draft.ts',
    sourceBlobSha: blobSha(sourceText),
    sourceCommitSha: '1'.repeat(40),
  };
  const optionsFromReader = {
    source,
    sourceText,
    verifySourceInput: (value: Readonly<LessonWorkflowStage2>) =>
      JSON.stringify(value) === JSON.stringify(readDeclarativeDraft(sourceText, 'lesson')),
    trustedSkillReferences: [
      {
        approved: true as const,
        id: verifiedMathSkillId,
        path: '#skillsData/geometry/figures/identify2dShapes',
        exported: 'identify2dShapes',
        sourceSha: 'a'.repeat(40),
      },
    ],
  };
  const plan = materializeLessonStage6(parsed, optionsFromReader);
  const codeFile = plan.files.find(file => file.path.endsWith('/rayCode/code.ts'));
  const module = plan.files.find(file => file.path.endsWith('/rayCode/index.ts'));
  assert.ok(codeFile);
  assert.ok(module);
  assert.equal(codeFile.content, codeSource);
  assert.match(module.content, /"language": "typescript"/);
  assert.match(module.content, /"en": "Simplified direct-light model"/);
  assert.match(module.content, /readCodeSource\(import\.meta\.url, "ts"\)/);
  assert.deepEqual(plan, materializeLessonStage6(parsed, optionsFromReader));
});

test('Image authoring requires a substantive generation prompt and rejects policy boilerplate', () => {
  const input = structuredClone(valid()) as unknown as Record<string, any>;
  const section = input.config.introduction.config;
  section.diagram = {
    config: {
      id: id('90'),
      slug: 'diagram',
      type: 'image',
      params: { width: 640, height: 360 },
      locale: { alt: { en: 'Lamp, opaque cube and cast shadow' } },
    },
    production: { purpose: 'Explain how the shadow forms', specification: 'A lamp and cube' },
  };
  section.children.push('diagram');
  assert.equal(
    lessonWorkflowStage2_Schema.safeParse(input).success,
    false,
    'generic intent is not a generation prompt',
  );
  section.diagram.production.prompt =
    'Create a diagram with a lamp at the left, one opaque blue cube in the center, a gray screen to the right, and a clearly defined cast shadow behind the cube, with light rays correctly aligned.';
  assert.equal(lessonWorkflowStage2_Schema.safeParse(input).success, true);
  section.diagram.production.offline = 'Generic offline-ready declaration';
  assert.equal(
    lessonWorkflowStage2_Schema.safeParse(input).success,
    false,
    'generic per-resource policy fields are not part of typed authoring',
  );
});

test('all ordinary Section kinds require a real Section-purpose handoff', () => {
  for (const kind of ['content', 'practice', 'codingTask', 'learningFlow'] as const) {
    const input = structuredClone(valid()) as any;
    input.config.introduction.config.type = kind;
    assert.equal(lessonWorkflowStage2_Schema.safeParse(input).success, true, kind + ' accepts full source');
    for (const invalid of [undefined, {}, { purpose: '  ' }, { purpose: 42 }]) {
      const candidate = structuredClone(input);
      if (invalid === undefined) delete candidate.config.introduction.production;
      else candidate.config.introduction.production = invalid;
      assert.equal(
        lessonWorkflowStage2_Schema.safeParse(candidate).success,
        false,
        kind + ' rejects absent/blank/wrong purpose',
      );
    }
  }
});

test('Text, Markdown and Code may omit redundant notes, but supplied notes cannot be blank', () => {
  const input = structuredClone(valid()) as any;
  delete input.config.introduction.config.prompt.production;
  assert.equal(lessonWorkflowStage2_Schema.safeParse(input).success, true);
  input.config.introduction.config.prompt.production = { specification: '  ' };
  assert.equal(lessonWorkflowStage2_Schema.safeParse(input).success, false);
  input.config.introduction.config.prompt.production = { readiness: 'ready' };
  assert.equal(lessonWorkflowStage2_Schema.safeParse(input).success, false);
});

test('Stage 2 media and Scene briefs enforce per-kind requirements before assets exist', () => {
  const base = structuredClone(valid()) as any;
  const container = base.config.introduction.config;
  const image = {
    config: {
      id: id('40'),
      slug: 'image',
      type: 'image',
      params: { width: 640, height: 360 },
      locale: { alt: { en: 'Shadow geometry' } },
    },
    production: {
      purpose: 'Explain the direction of light',
      prompt:
        'Create an educational view of a desk lamp on the left and an opaque block at center casting a shadow to the right, with straight light rays and a white background.',
    },
  };
  const video = {
    config: {
      id: id('41'),
      slug: 'video',
      type: 'video',
      params: {},
      locale: { label: { en: 'A demonstration' } },
    },
    production: {
      specification: 'Record a correct demonstration with a visible shadow and an accessible alternative.',
      storyboard: 'Show the lamp, move the block, then compare where the shadow appears.',
      hasSpeech: false,
    },
  };
  const audio = {
    config: {
      id: id('42'),
      slug: 'audio',
      type: 'audio',
      params: {},
      locale: { title: { en: 'Sound demonstration' } },
    },
    production: { specification: 'Play two distinct sounds with a text equivalent.', hasSpeech: false },
  };
  const subtitles = {
    config: { id: id('43'), slug: 'subtitles', type: 'subtitles', params: {}, locale: {} },
    production: { specification: 'Provide exact source-language captions and cue timing as WebVTT.' },
  };
  const youtube = {
    config: {
      id: id('44'),
      slug: 'youtube',
      type: 'youtube',
      params: { mode: 'link' },
      locale: { label: 'Reference video' },
    },
    production: {
      specification: 'Identify the intended accessible resource, permissions and offline-equivalent explanation.',
    },
  };
  const scene = {
    config: { id: id('45'), slug: 'scene', type: 'scene', params: {}, locale: { value: { en: 'Try it' } } },
    production: {
      purpose: 'Explore shadow changes',
      specification: 'Provide keyboard actions, state changes, feedback, reset and a nonvisual equivalent.',
    },
  };
  Object.assign(container, { image, video, audio, subtitles, youtube, scene });
  container.children.push('image', 'video', 'audio', 'subtitles', 'youtube', 'scene');
  assert.equal(
    lessonWorkflowStage2_Schema.safeParse(base).success,
    true,
    'all media can be planned without delivered assets',
  );

  for (const key of ['image', 'video', 'audio', 'subtitles', 'youtube', 'scene']) {
    const candidate = structuredClone(base);
    delete candidate.config.introduction.config[key].production;
    assert.equal(lessonWorkflowStage2_Schema.safeParse(candidate).success, false, key + ' needs production');
  }
  for (const [key, field] of [
    ['image', 'purpose'],
    ['image', 'prompt'],
    ['video', 'specification'],
    ['video', 'storyboard'],
    ['audio', 'specification'],
    ['subtitles', 'specification'],
    ['youtube', 'specification'],
    ['scene', 'purpose'],
    ['scene', 'specification'],
  ]) {
    const candidate = structuredClone(base);
    candidate.config.introduction.config[key].production[field] = '   ';
    assert.equal(lessonWorkflowStage2_Schema.safeParse(candidate).success, false, key + '.' + field + ' is required');
  }
  for (const key of ['video', 'audio']) {
    const candidate = structuredClone(base);
    candidate.config.introduction.config[key].production.hasSpeech = true;
    assert.equal(lessonWorkflowStage2_Schema.safeParse(candidate).success, false, key + ' spoken content needs script');
    candidate.config.introduction.config[key].production.script = '   ';
    assert.equal(lessonWorkflowStage2_Schema.safeParse(candidate).success, false, key + ' rejects blank script');
    candidate.config.introduction.config[key].production.script = 'Read this exact source-language script aloud.';
    assert.equal(
      lessonWorkflowStage2_Schema.safeParse(candidate).success,
      true,
      key + ' accepts a reviewed speech script',
    );
  }
});

test('reviewed source yields deterministic ordinary Lesson and nested Section/ContentBlock manifests', () => {
  const input = valid();
  const original = structuredClone(input);
  const result = produce(input);
  assert.deepEqual(input, original, 'pure source planning must not mutate the authored Stage 2 object');
  assert.deepEqual(result, produce(input), 'deterministic generated source');
  assert.equal(result.materializedPath, folder + 'index.ts');
  assert.equal(result.sourceBlobSha, reviewed.sourceBlobSha);
  assert.equal(result.publishable, false, 'generation does not mean publishing');
  const paths = result.files.map(file => file.path);
  assert.deepEqual(
    paths.filter(path => path.endsWith('index.ts')).sort(),
    [
      folder + 'index.ts',
      folder + 'sections/index.ts',
      folder + 'sections/introduction/index.ts',
    ].sort(),
  );
  assert(paths.includes(folder + 'sections/introduction/prompt.ts'));
  assert(paths.includes(folder + 'methodology.md'));
  assert(!paths.includes(folder + 'specification.md'));
  assert(paths.includes(folder + 'constants.ts'));
  assert(!paths.includes(folder + 'languages.ts'));
  assert(!paths.includes(folder + 'sections/introduction/specification.md'));
  assert(!paths.includes(folder + 'sections/introduction/prompt/specification.md'));
  const root = result.files.find(file => file.path === folder + 'index.ts')!.content;
  assert.match(root, /defineLesson<"basics"/);
  assert.match(root, /"children": \["introduction"\]/);
  assert.match(root, /"id": "12345678-1234-4234-8234-123456789001"/);
  assert.doesNotMatch(root, /"methodology":/);
  assert.match(
    result.files.find(file => file.path === folder + 'methodology.md')!.content,
    /Source lesson methodology/,
  );
  const rootMethodology = result.files.find(file => file.path === folder + 'methodology.md')!.content;
  assert.match(rootMethodology, /One observable learning outcome/);
  assert.match(rootMethodology, /Section: introduction/);
  assert.match(rootMethodology, /Reviewed sequence/);
  assert.doesNotThrow(
    () => assertLessonStage6ReleaseReady(result),
    'no unresolved resources in a complete one-locale Lesson',
  );
  for (const file of result.files.filter(file => file.kind === 'typescript')) {
    const parsed = ts.createSourceFile(file.path, file.content, ts.ScriptTarget.ES2022, true);
    assert.equal(
      (parsed as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics.length,
      0,
      'emitted TS parses: ' + file.path,
    );
  }
});

function assertSemanticModules(plan: ReturnType<typeof materializeLessonStage6>): void {
  // Resolve the checkout containing the compiled test, never the caller's cwd.
  let workspace = __dirname;
  while (!existsSync(join(workspace, 'shared/engine/package.json'))) {
    const parent = dirname(workspace);
    assert.notEqual(parent, workspace, 'repository root not found');
    workspace = parent;
  }
  // Validate the Engine-owned Lesson Config source tree against the real
  // Configurator contracts. Executable Scene TSX drafts have separate React
  // and CSS-module compilation boundaries in the textbook's scene workspace.
  // They still must parse as valid TSX here, even while blocked for release.
  const sceneDrafts = plan.files.filter(file => file.kind === 'typescript' && file.path.includes('/scenes/'));
  for (const file of sceneDrafts) {
    const parsed = ts.createSourceFile(
      file.path,
      file.content,
      ts.ScriptTarget.ES2022,
      true,
      file.path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    assert.deepEqual(
      (parsed as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
      [],
      'invalid Scene TypeScript syntax: ' + file.path,
    );
  }
  const files = new Map(
    plan.files
      .filter(file => file.kind === 'typescript' && file.path.startsWith(folder))
      .map(file => [resolve(workspace, file.path), file.content]),
  );
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  };
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const directoryExists = host.directoryExists?.bind(host);
  host.readFile = filename => files.get(resolve(filename)) ?? readFile(filename);
  host.fileExists = filename => files.has(resolve(filename)) || fileExists(filename);
  host.directoryExists = dirname =>
    [...files.keys()].some(filename => filename.startsWith(resolve(dirname) + sep)) ||
    directoryExists?.(dirname) === true;
  options.paths = {
    '#lessonsData/*': [resolve(workspace, 'content/math/data/lessons/*')],
    '#skillsData/*': [resolve(workspace, 'content/math/data/skills/*')],
  };
  const program = ts.createProgram([...files.keys()], options, host);
  const errors = ts.getPreEmitDiagnostics(program).filter(issue => issue.category === ts.DiagnosticCategory.Error);
  assert.deepEqual(
    errors.map(
      issue => (issue.file?.fileName ?? '<global>') + ':' + ts.flattenDiagnosticMessageText(issue.messageText, '\n'),
    ),
    [],
    'emitted modules must be assignable to actual @svitlo/engine/build contracts',
  );
}
test('Stage 6 imports only Skills from the owning textbook #skillsData alias', () => {
  const result = produce();
  const root = result.files.find(file => file.path === folder + 'index.ts')!.content;
  assert.match(root, /import \{ identify2dShapes \} from "#skillsData\/geometry\/figures\/identify2dShapes"/);
  assert.match(root, /"skills": \[identify2dShapes\.id\]/);
  assert.doesNotMatch(root, /TODO \(BLOCKER\): Import the actual Skill/);
  const bad = stage2Source.replace(
    '#skillsData/geometry/figures/identify2dShapes',
    '../../content/playground/data/skills/foo',
  );
  const altered = {
    ...options,
    sourceText: bad,
    source: { ...options.source, sourceBlobSha: blobSha(bad) },
  };
  assert.throws(() => produce(valid(), altered), /owning textbook #skillsData taxonomy/);
});

test('generated Lesson source passes the real TypeScript semantic checker', () => {
  assertSemanticModules(produce());
});
test('generated complete Lesson runs actual Config build.data(), not a mocked factory', () => {
  const plan = produce();
  const sources = new Map(
    plan.files.filter(file => file.kind === 'typescript').map(file => [file.path.slice(folder.length), file.content]),
  );
  const modules = new Map<string, Record<string, unknown>>();
  function load(relative: string): Record<string, unknown> {
    const normalized = posix.normalize(relative);
    const cached = modules.get(normalized);
    if (cached) return cached;
    const source = sources.get(normalized);
    assert.notEqual(source, undefined, 'expected module ' + normalized);
    const exports: Record<string, unknown> = {};
    modules.set(normalized, exports);
    const js = ts.transpileModule(source!, {
      fileName: normalized,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
      },
    }).outputText;
    const execute = vm.compileFunction(js, ['require', 'exports']);
    execute((specifier: string) => {
      if (specifier === '@svitlo/engine/build') return { defineLesson, defineContentSection, defineText };
      if (specifier === '#skillsData/geometry/figures/identify2dShapes')
        return { identify2dShapes: { id: verifiedMathSkillId } };
      if (specifier.startsWith('#lessonsData/') && specifier.endsWith('/constants')) return load('constants.ts');
      assert(specifier.startsWith('.'), 'only exact imported generated modules allowed');
      const next = posix.join(posix.dirname(normalized), specifier);
      return load(sources.has(next + '.ts') ? next + '.ts' : next + '/index.ts');
    }, exports);
    return exports;
  }
  const lesson = load('index.ts').basics as {
    build: {
      data: (opts: { languages: string[] }) => {
        base: { children: string[]; introduction: { type: string }; skills: string[] };
      };
    };
  };
  const props = lesson.build.data({ languages: ['en'] });
  assert.equal(props.base.children.length, 1);
  assert.equal(props.base.introduction.type, 'content');
  assert.deepEqual(props.base.skills, [verifiedMathSkillId]);
});
test('Lesson Stage 1 remains insufficient; completed Stage 2 can materialize regardless of origin', () => {
  const stage1 = valid();
  delete (stage1.config as unknown as { children?: unknown }).children;
  assert.throws(() => produce(stage1), /children|Invalid Lesson Stage 2 input/);
  assert.equal(produce().lessonId, id('01'));
});
test('standalone and Course-originated Stage 2 inputs use identical source materialization', () => {
  const standalone = valid();
  const courseOrigin = structuredClone(standalone);
  const first = produce(standalone);
  assert.deepEqual(produce(courseOrigin), first);
});
test('trust rejects source SHA drift, invalid path and unverified pinned source', () => {
  assert.throws(() => produce(valid(), { ...options, sourceText: 'tampered' }), /untrusted source/);
  assert.throws(() => produce(valid(), { ...options, verifySourceInput: () => false }), /untrusted source/);
  assert.throws(
    () =>
      produce(valid(), {
        ...options,
        source: {
          ...reviewed,
          sourceBlobSha: '0'.repeat(40),
        },
      }),
    /untrusted source/,
  );
  assert.throws(
    () =>
      produce(valid(), {
        ...options,
        source: {
          ...reviewed,
          sourcePath: 'content/math/data/lessons/1/../../../other/index.ts',
        },
      }),
    /untrusted source/,
  );
});
test('incomplete Lesson params and source-language plan fail closed without fabrication', () => {
  const input = valid();
  delete (input.config.params as { sections?: unknown }).sections;
  const root = produce(input).files.find(file => file.path.endsWith('/index.ts') || file.path === 'index.ts');
  assert.ok(root);
  const output = produce(input)
    .files.map(file => file.content)
    .join('\n');
  for (const key of ['allowNavigation', 'allowSkipping', 'showIndexes'])
    assert.match(output, new RegExp('"' + key + '": true'));
  const partial = valid();
  partial.config.params.sections.allowNavigation = false;
  delete (partial.config.params.sections as { showIndexes?: boolean }).showIndexes;
  const partialOutput = produce(partial)
    .files.map(file => file.content)
    .join('\n');
  assert.match(partialOutput, /"allowNavigation": false/);
  assert.match(partialOutput, /"showIndexes": true/);
  const missingPolicy = valid();
  delete (missingPolicy.config.params as { quizRequiredForCompletion?: boolean }).quizRequiredForCompletion;
  assert.throws(() => produce(missingPolicy), /incomplete or invalid Lesson Config params/);
  const lang = valid();
  lang.production.languages.planned = ['uk'];
  assert.throws(() => produce(lang), /invalid reviewed document\/planned languages/);
});
test('four independent assessment decisions, enabled required Sections and completion policy', () => {
  const bankOnly = valid();
  bankOnly.production.assessment.questionBankRequired = true;
  bankOnly.production.assessment.flashcardBankRequired = true;
  assert.doesNotThrow(() => produce(bankOnly), 'bank ownership does not create Quiz or Cards Sections');
  const quiz = valid();
  quiz.production.assessment.quizSectionRequired = true;
  assert.throws(() => produce(quiz), /enabled Quiz Section/);
  const cards = valid();
  cards.production.assessment.flashcardsSectionRequired = true;
  assert.throws(() => produce(cards), /enabled Flashcards Section/);
  const required = valid();
  required.config.params.quizRequiredForCompletion = true;
  assert.throws(() => produce(required), /enabled Quiz Section/);
  const noPolicy = valid();
  delete (noPolicy.production.assessment as Partial<typeof assessment>).flashcardsSectionRequired;
  assert.throws(() => produce(noPolicy), /four independent assessment decisions/);
});
test('authored enabled Quiz and Flashcards Sections pass separate source materializers', () => {
  const input = structuredClone(valid()) as unknown as LessonWorkflowStage2;
  input.config.reviewQuiz = {
    config: {
      type: 'quiz',
      id: id('05'),
      slug: 'reviewQuiz',
      params: {
        selection: { mode: 'all', questionIds: [id('07')] },
        layout: { mode: 'stack' },
        feedbackMode: 'immediate',
        interaction: {
          retries: 0,
          showErrors: true,
          showCorrectAnswers: true,
          allowExplanations: false,
          allowDeferring: false,
          allowQuestionNavigation: false,
          skippable: false,
        },
        results: { visibility: 'immediate', showScore: true },
      },
      locale: { title: 'Quiz', navigationLabel: 'Q' },
      children: [],
    },
    production: { pedagogicalIntent: 'Gather evidence of the intended cognitive operation' },
  } as LessonWorkflowStage2Section;
  input.config.reviewCards = {
    config: {
      type: 'flashcards',
      id: id('06'),
      slug: 'reviewCards',
      params: { selection: { flashcardIds: [id('08')] } },
      locale: { title: 'Cards', navigationLabel: 'C' },
      children: [],
    },
    production: { pedagogicalIntent: 'Reinforce retrieval of the reviewed fact' },
  } as LessonWorkflowStage2Section;
  for (const kind of ['reviewQuiz', 'reviewCards'] as const) {
    const entry = input.config[kind] as any;
    assert.equal(
      lessonWorkflowSection_Schema.safeParse({
        ...entry,
        production: { pedagogicalIntent: 'Specific learning function', purpose: 'Distinct Section role' },
      }).success,
      true,
      kind + ' accepts complementary optional purpose',
    );
    for (const production of [
      undefined,
      {},
      { purpose: 'General Section purpose' },
      { pedagogicalIntent: ' ' },
      { pedagogicalIntent: 12 },
    ]) {
      assert.equal(
        lessonWorkflowSection_Schema.safeParse({ ...entry, production }).success,
        false,
        kind + ' must provide distinct nonblank pedagogical intent',
      );
    }
  }
  input.config.children.push('reviewQuiz', 'reviewCards');
  input.config.params = {
    ...input.config.params,
    quizRequiredForCompletion: true,
  };
  input.production.assessment.quizSectionRequired = true;
  input.production.assessment.flashcardsSectionRequired = true;
  const sourceFor = (value: LessonWorkflowStage2) => {
    // These are executable Configurator imports, not handwritten bank UUIDs.
    const reviewedObject = JSON.stringify(value, null, 2)
      // Retain the real imported Skill.id: literal Skill UUIDs correctly block release.
      .replace(reviewedSkillLiteral, '"skills": [identify2dShapes.id]')
      .replace(/"questionIds": \[\s*"[^"]+"\s*\]/, '"questionIds": [reviewQuestion.id]')
      .replace(/"flashcardIds": \[\s*"[^"]+"\s*\]/, '"flashcardIds": [memoryCard.id]');
    const sourceText = [
      "import { identify2dShapes } from '#skillsData/geometry/figures/identify2dShapes';",
      "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
      "import { reviewQuestion } from './questions/multipleChoice/example';",
      "import { reviewCard as memoryCard } from './flashcards/example';",
      'export const stage2 = ' + reviewedObject + ' satisfies LessonWorkflowStage2;',
      '',
    ].join('\n');
    return {
      ...options,
      sourceText,
      source: { ...reviewed, sourceBlobSha: blobSha(sourceText) },
    };
  };
  const plan = materializeLessonStage6(input, sourceFor(input));
  assert(plan.files.some(file => file.path === folder + 'sections/reviewQuiz/index.ts'));
  assert(plan.files.some(file => file.path === folder + 'sections/reviewCards/index.ts'));
  const quizSource = plan.files.find(file => file.path === folder + 'sections/reviewQuiz/index.ts')!.content;
  const cardsSource = plan.files.find(file => file.path === folder + 'sections/reviewCards/index.ts')!.content;
  assert(
    quizSource.includes('import { reviewQuestion as stage6_ref_0 } from "../../questions/multipleChoice/example";'),
  );
  assert(cardsSource.includes('import { reviewCard as stage6_ref_0 } from "../../flashcards/example";'));
  assert(quizSource.includes('"questionIds": [stage6_ref_0.id]'));
  assert(cardsSource.includes('"flashcardIds": [stage6_ref_0.id]'));
  assert(!quizSource.includes(id('07')), 'bank UUID must not replace Configurator reference');
  assert(!cardsSource.includes(id('08')), 'bank UUID must not replace Configurator reference');
  assert.deepEqual(
    plan.diagnostics.filter(diagnostic => diagnostic.code.startsWith('pending-')),
    [],
    'complete imported assessment Sections should not have pending diagnostics',
  );
  assert.doesNotThrow(() => assertLessonStage6ReleaseReady(plan));
  const provisional = structuredClone(input);
  const quiz = provisional.config.reviewQuiz as unknown as {
    config: { params: { selection: { questionIds: string[] } } };
  };
  quiz.config.params.selection.questionIds = ['feedc0de-1234-4234-8234-123456789007'];
  const blocked = materializeLessonStage6(provisional, sourceFor(provisional));
  assert.throws(() => assertLessonStage6ReleaseReady(blocked), /publication blocked/);

  // Fail closed on handwritten UUIDs or nonimported expressions in a reviewed
  // nonempty selection, rather than silently producing magic UUID literals.
  const literal = [
    "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
    'export const stage2 = ' + JSON.stringify(input, null, 2) + ' satisfies LessonWorkflowStage2;',
    '',
  ].join('\n');
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...options,
        sourceText: literal,
        source: { ...reviewed, sourceBlobSha: blobSha(literal) },
      }),
    /requires imported Question/,
  );
  const inert = [
    "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
    'export default ' + JSON.stringify(input, null, 2) + ' satisfies LessonWorkflowStage2;',
    '',
  ].join('\n');
  const inertPlan = materializeLessonStage6(input, {
    ...options,
    sourceText: inert,
    source: { ...reviewed, sourceBlobSha: blobSha(inert) },
  });
  for (const [name, expectedId] of [
    ['reviewQuiz', id('07')],
    ['reviewCards', id('08')],
  ] as const) {
    const sectionSource =
      inertPlan.files.find(file => file.path === folder + 'sections/' + name + '/index.ts')?.content ?? '';
    assert.match(sectionSource, /TODO \(BLOCKER\): Replace provisional/);
    assert.match(sectionSource, new RegExp(expectedId));
  }
  assert.throws(() => assertLessonStage6ReleaseReady(inertPlan), /publication blocked/);

  // A trusted gate resolves each inert ID against its exact independently
  // published source without executing an authored value import.
  const lessonBankPrefix = '#lessonsData/1/' + id('01');
  const trustedSkillReferences = [
    {
      approved: true as const,
      id: verifiedMathSkillId,
      path: '#skillsData/geometry/figures/identify2dShapes',
      exported: 'identify2dShapes',
      sourceSha: 'a'.repeat(40),
    },
  ];
  const trustedBankSelections = [
    {
      sectionKey: 'reviewQuiz',
      kind: 'quiz' as const,
      members: [
        {
          approved: true as const,
          id: id('07'),
          sourceSha: 'b'.repeat(40),
          importPath: lessonBankPrefix + '/questions/selectOneAnswer/reviewQuestion',
          exportName: 'reviewQuestion',
        },
      ],
    },
    {
      sectionKey: 'reviewCards',
      kind: 'flashcards' as const,
      members: [
        {
          approved: true as const,
          id: id('08'),
          sourceSha: 'c'.repeat(40),
          importPath: lessonBankPrefix + '/flashcards/reviewCard',
          exportName: 'reviewCard',
        },
      ],
    },
  ];
  const trustedOptions = {
    ...options,
    sourceText: inert,
    source: { ...reviewed, sourceBlobSha: blobSha(inert) },
    trustedSkillReferences,
    trustedBankSelections,
  };
  const trustedPlan = materializeLessonStage6(input, trustedOptions);
  const trustedLesson = trustedPlan.files.find(file => file.path === folder + 'index.ts')!.content;
  const trustedQuiz = trustedPlan.files.find(file => file.path === folder + 'sections/reviewQuiz/index.ts')!.content;
  const trustedCards = trustedPlan.files.find(file => file.path === folder + 'sections/reviewCards/index.ts')!.content;
  assert.match(trustedLesson, /import \{ identify2dShapes \}/);
  assert.match(trustedQuiz, /#lessonsData\/1\/.+\/questions\/selectOneAnswer\/reviewQuestion/);
  assert.match(trustedCards, /#lessonsData\/1\/.+\/flashcards\/reviewCard/);
  assert.match(trustedQuiz, /\[stage6_ref_0.id\]/);
  assert.match(trustedCards, /\[stage6_ref_0.id\]/);
  assert.doesNotThrow(() => assertLessonStage6ReleaseReady(trustedPlan));
  assert.deepEqual(trustedPlan, materializeLessonStage6(input, trustedOptions));
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...trustedOptions,
        trustedSkillReferences: [{ ...trustedSkillReferences[0], sourceSha: 'unsafe' }],
      }),
    /unapproved or mismatched trusted Skill/,
  );
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...trustedOptions,
        trustedBankSelections: [
          {
            ...trustedBankSelections[0],
            members: [{ ...trustedBankSelections[0].members[0], id: id('09') }],
          },
          trustedBankSelections[1],
        ],
      }),
    /unapproved or mismatched Lesson-owned bank member/,
  );
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...trustedOptions,
        trustedBankSelections: [
          {
            ...trustedBankSelections[0],
            sectionKey: 'notAuthored',
          },
          trustedBankSelections[1],
        ],
      }),
    /absent authored Section/,
  );

  const unbound = sourceFor(input).sourceText.replace('reviewQuestion.id', 'notImported.id');
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...options,
        sourceText: unbound,
        source: { ...reviewed, sourceBlobSha: blobSha(unbound) },
      }),
    /without an executable Configurator import/,
  );
  const expression = sourceFor(input).sourceText.replace('reviewQuestion.id', 'getQuestion().id');
  assert.throws(
    () =>
      materializeLessonStage6(input, {
        ...options,
        sourceText: expression,
        source: { ...reviewed, sourceBlobSha: blobSha(expression) },
      }),
    /must reference a static member/,
  );

  // References through a named bank map must also remain references.
  const throughBank = sourceFor(input)
    .sourceText.replace(
      "import { reviewQuestion } from './questions/multipleChoice/example';",
      "import { questions } from './questions';",
    )
    .replace('reviewQuestion.id', 'questions.multipleChoice.example.id');
  const bankPlan = materializeLessonStage6(input, {
    ...options,
    sourceText: throughBank,
    source: { ...reviewed, sourceBlobSha: blobSha(throughBank) },
  });
  const bankQuiz = bankPlan.files.find(file => file.path === folder + 'sections/reviewQuiz/index.ts')!.content;
  assert(bankQuiz.includes('import { questions as stage6_ref_0 } from "../../questions";'));
  assert(bankQuiz.includes('"questionIds": [stage6_ref_0.multipleChoice.example.id]'));
});

test('duplicate UUID, wrong slug, invalid order and unsanctioned identity are rejected', () => {
  const duplicate = valid();
  duplicate.config.introduction.config.id = id('01');
  assert.throws(() => produce(duplicate), /duplicate authored UUID/);
  const invalidSlug = valid();
  invalidSlug.config.introduction.config.slug = '../escape';
  assert.throws(() => produce(invalidSlug), /invalid authored entity identity/);
  const ordering = valid();
  ordering.config.children = ['unknown'];
  assert.throws(() => produce(ordering), /every authored child must be ordered once/);
});
test('planned translations and missing Scene remain explicit nonpublishable blockers', () => {
  const translated = valid();
  translated.production.languages.planned.push('uk');
  const plan = produce(translated);
  assert(plan.diagnostics.some(item => item.code === 'pending-localizations'));
  assert.throws(() => assertLessonStage6ReleaseReady(plan), /publication blocked/);
});

test('typed Stage 2 media placeholders survive nested materialization and fail publication', async () => {
  const resource = (purpose: string) => ({
    purpose,
    specification: 'Produce the reviewed learning resource',
  });
  const image = (slug: string, number: string, fileName?: string) => ({
    config: {
      id: id(number),
      slug,
      type: 'image' as const,
      params: { width: 640, height: 480 },
      locale: { alt: { en: 'An accessible diagram', uk: 'Український опис' }, ...(fileName ? { fileName } : {}) },
    },
    production: {
      ...resource('Explain the diagram'),
      prompt:
        'Draw a clean educational schematic with one yellow desk lamp on the left, an opaque blue cube at center, and a clearly outlined shadow on a neutral screen at right; mark the straight light rays.',
    },
  });
  const video = (slug: string, number: string, fileName?: string) => ({
    config: {
      id: id(number),
      slug,
      type: 'video' as const,
      params: {},
      locale: { label: { en: 'Watch the explanation' }, ...(fileName ? { fileName } : {}) },
    },
    production: {
      ...resource('Show the process'),
      storyboard: 'First show the starting state, then the change, then the result',
      hasSpeech: false,
    },
  });
  const audio = (slug: string, number: string) => ({
    config: { id: id(number), slug, type: 'audio' as const, params: {}, locale: { title: { en: 'Narration' } } },
    production: {
      ...resource('Narrate the process'),
      hasSpeech: true,
      script: 'Listen as we describe how the process works.',
    },
  });
  const subtitles = (slug: string, number: string) => ({
    config: { id: id(number), slug, type: 'subtitles' as const, params: {}, locale: {} },
    production: resource('Caption the process'),
  });
  const scene = {
    config: {
      id: id('28'),
      slug: 'interaction',
      type: 'scene' as const,
      params: {},
      locale: { value: { title: { en: 'Try it' } } },
    },
    production: resource('Practice the concept'),
  };
  const base = valid();
  const fixture: LessonWorkflowStage2 = {
    config: {
      ...base.config,
      skills: [verifiedMathSkillId],
      children: ['introduction', 'quest'],
      introduction: {
        ...base.config.introduction,
        config: {
          ...base.config.introduction.config,
          children: ['prompt', 'image', 'video', 'audio', 'subtitles', 'link', 'embed', 'carousel', 'checkpoint'],
          prompt: base.config.introduction.config.prompt,
          image: image('image', '09'),
          video: video('video', '10'),
          audio: audio('audio', '11'),
          subtitles: subtitles('subtitles', '12'),
          link: {
            config: {
              id: id('13'),
              slug: 'link',
              type: 'youtube',
              params: { mode: 'link' },
              locale: { label: 'Open video' },
            },
            production: resource('Offer the source video'),
          },
          embed: {
            config: {
              id: id('14'),
              slug: 'embed',
              type: 'youtube',
              params: { mode: 'embed' },
              locale: { label: 'Watch video', href: { uk: 'https://www.youtube.com/watch?v=real' } },
            },
            production: resource('Show the source video'),
          },
          carousel: {
            config: {
              id: id('15'),
              slug: 'carousel',
              type: 'carousel',
              params: {},
              locale: {},
              children: ['slide'],
              slide: image('slide', '16', id('29') + '.png'),
            },
            production: { purpose: 'Compare explanatory images as a sequence' },
          },
          checkpoint: {
            config: {
              id: id('17'),
              slug: 'checkpoint',
              type: 'checkpoint',
              params: { requireCompletion: true },
              locale: { title: 'Check' },
              children: ['first'],
              first: {
                config: {
                  id: id('18'),
                  slug: 'first',
                  type: 'checkpointItem',
                  check: true,
                  question: {
                    config: {
                      id: id('19'),
                      slug: 'question',
                      type: 'text',
                      params: {},
                      locale: { value: 'What happened?' },
                    },
                    production: { purpose: 'Ask the learner' },
                  },
                  answer: {
                    config: {
                      id: id('20'),
                      slug: 'answer',
                      type: 'checkpointAnswer',
                      children: ['answerImage'],
                      answerImage: image('answerImage', '21'),
                    },
                  },
                },
              },
            },
            production: { purpose: 'Check the learner can explain what happened' },
          },
        },
      },
      quest: {
        config: {
          id: id('22'),
          slug: 'quest',
          type: 'quest',
          params: {},
          locale: { title: 'Quest', navigationLabel: 'Q' },
          stages: {
            start: {
              config: {
                id: id('23'),
                slug: 'start',
                type: 'questStage',
                content: {
                  video: { medium: video('medium', '24'), small: video('small', '25', id('30') + '.mp4') },
                  audio: { dialogue: audio('dialogue', '26'), narration: null, background: null },
                  image: image('questImage', '27'),
                  subtitles: subtitles('questSubtitles', '31'),
                },
              },
              production: {
                specification:
                  'Start in a guided state; play each media alternative and allow a supported transition to the Task.',
              },
            },
          },
          tasks: {
            start: {
              config: { id: id('32'), slug: 'start', type: 'questTask', scene },
              production: {
                specification: 'Let the learner complete the Scene and transition back with retry feedback.',
              },
            },
          },
        },
        production: { ...resource('Guide practice'), runtimeStatus: 'unimplemented' },
      },
    },
    production: { ...base.production, languages: { document: 'en', planned: ['en'] } },
  };
  assert.equal(
    lessonWorkflowStage2_Schema.safeParse(fixture).success,
    true,
    'complete nested per-kind briefs are a valid Stage 2 source',
  );
  for (const [location, invalidate] of [
    [
      'Carousel purpose',
      (v: any) => {
        delete v.config.introduction.config.carousel.production;
      },
    ],
    [
      'Carousel nested Image',
      (v: any) => {
        delete v.config.introduction.config.carousel.config.slide.production.purpose;
      },
    ],
    [
      'Checkpoint purpose',
      (v: any) => {
        v.config.introduction.config.checkpoint.production.purpose = '  ';
      },
    ],
    [
      'Checkpoint answer Image',
      (v: any) => {
        delete v.config.introduction.config.checkpoint.config.first.config.answer.config.answerImage.production;
      },
    ],
    [
      'Quest purpose',
      (v: any) => {
        delete v.config.quest.production.purpose;
      },
    ],
    [
      'Quest Stage specification',
      (v: any) => {
        delete v.config.quest.config.stages.start.production;
      },
    ],
    [
      'Quest Task specification',
      (v: any) => {
        v.config.quest.config.tasks.start.production.specification = '  ';
      },
    ],
    [
      'Quest Task Scene',
      (v: any) => {
        delete v.config.quest.config.tasks.start.config.scene.production.specification;
      },
    ],
    [
      'Quest nested video',
      (v: any) => {
        delete v.config.quest.config.stages.start.config.content.video.medium.production.storyboard;
      },
    ],
    [
      'Quest nested audio',
      (v: any) => {
        delete v.config.quest.config.stages.start.config.content.audio.dialogue.production.script;
      },
    ],
    [
      'Quest nested subtitles',
      (v: any) => {
        delete v.config.quest.config.stages.start.config.content.subtitles.production;
      },
    ],
    [
      'Quest runtime status',
      (v: any) => {
        v.config.quest.production.runtimeStatus = 'implemented';
      },
    ],
  ] as const) {
    const invalid = structuredClone(fixture) as any;
    invalidate(invalid);
    assert.equal(lessonWorkflowStage2_Schema.safeParse(invalid).success, false, location + ' is mandatory');
  }
  const plan = materializeLessonStage6(fixture, options);
  assert.deepEqual(plan.sectionOwners, ['introduction', 'quest']);
  assert.deepEqual(plan, materializeLessonStage6(fixture, options));
  const generatedVideo =
    plan.files.find(file => file.path === folder + 'sections/introduction/video.ts')?.content ?? '';
  assert.match(generatedVideo, /# hasSpeech[\s\S]*false/);
  assert.match(generatedVideo, /# storyboard[\s\S]*First show/);
  const generatedAudio =
    plan.files.find(file => file.path === folder + 'sections/introduction/audio.ts')?.content ?? '';
  assert.match(generatedAudio, /# script[\s\S]*Listen as we describe/);
  const generatedImage =
    plan.files.find(file => file.path === folder + 'sections/introduction/image.ts')?.content ?? '';
  assert.match(generatedImage, /# purpose[\s\S]*Explain the diagram/);
  const generatedQuestScene =
    plan.files.find(
      file =>
        file.path.includes('/scenes/') && file.path.endsWith('.tsx') && file.content.includes('Practice the concept'),
    )?.content ?? '';
  assert.match(generatedQuestScene, /Purpose: Practice the concept/);
  const lessonRoot = plan.files.find(file => file.path === folder + 'index.ts')?.content ?? '';
  assert.match(lessonRoot, /TODO \(BLOCKER\): Implement and verify Quest runtime support or remove the Quest/);
  assert.doesNotMatch(lessonRoot, /child_section_items_quest|\.\/sections\/quest/);
  assert.match(lessonRoot, /"children": \["introduction"\]/);
  const runtimeBarrel = plan.files.find(file => file.path === folder + 'sections/index.ts')?.content ?? '';
  assert.match(runtimeBarrel, /export \{ introduction \}/);
  assert.doesNotMatch(runtimeBarrel, /quest/);
  assert(plan.files.some(file => file.path.endsWith('/sections/quest/stages/start/video/medium.ts')));
  assert(plan.files.some(file => file.path === folder + 'sections/quest/index.ts'));
  assert(plan.files.some(file => file.path === folder + 'sections/quest/stages.ts'));
  assert(plan.files.some(file => file.path === folder + 'sections/quest/tasks.ts'));

  // One end-to-end source regression, rather than a synthetic publisher plan:
  // pinned inert Quest draft -> real Reader -> real Engine Stage 6 renderer
  // -> tokenless manifest -> independent publisher manifest validation.
  const authoredSource = [
    "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
    'export default ' + JSON.stringify(fixture, null, 2) + ' satisfies LessonWorkflowStage2;',
    '',
  ].join('\n');
  const parsedDraft = readDeclarativeDraft(authoredSource, 'lesson');
  assert.deepEqual(JSON.parse(JSON.stringify(parsedDraft)), JSON.parse(JSON.stringify(fixture)));
  const candidateRoot = mkdtempSync(join(tmpdir(), 'svitlo-real-quest-gate-'));
  try {
    const draftPath = join(candidateRoot, folder, 'draft.ts');
    mkdirSync(dirname(draftPath), { recursive: true });
    writeFileSync(draftPath, authoredSource);
    const git = (...args: string[]) => execFileSync('git', args, { cwd: candidateRoot, encoding: 'utf8' }).trim();
    git('init', '-q');
    git('add', '.');
    git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'Pinned Quest');
    const head = git('rev-parse', 'HEAD');
    const pinned = {
      sourcePath: folder + 'draft.ts',
      sourceBlobSha: blobSha(authoredSource),
      sourceCommitSha: head,
    };
    const realPlan = materializeLessonStage6(parsedDraft, {
      source: pinned,
      sourceText: authoredSource,
      verifySourceInput: (value, actual, text) =>
        actual.sourceBlobSha === pinned.sourceBlobSha &&
        text === authoredSource &&
        JSON.stringify(value) === JSON.stringify(parsedDraft),
      trustedSkillReferences: [
        {
          approved: true,
          id: verifiedMathSkillId,
          path: '#skillsData/geometry/figures/identify2dShapes',
          exported: 'identify2dShapes',
          sourceSha: 'a'.repeat(40),
        },
      ],
    });
    const ciRoot = resolve(process.cwd(), '../../scripts/ci/lessonMaterialization');
    // Engine test specs compile as CommonJS; Node 26 can load the isolated,
    // dependency-free trusted ESM publisher without a file:// require.
    const load = createRequire(join(ciRoot, 'lesson-typed-materialization.mjs'));
    const { indexed, typedManifest, verifyTypedManifest } = load(join(ciRoot, 'lesson-typed-materialization.mjs'));
    const { lessonSourceIdentity } = load(join(ciRoot, 'lesson-typed-gate.mjs'));
    const info = {
      number: 960,
      repo: 'KiT-Maverik/svitlo',
      head,
      branch: 'agent/lesson',
      base: 'develop',
      baseHead: 'b'.repeat(40),
      actor: 'reviewer',
      sourceBlob: pinned.sourceBlobSha,
      identity: lessonSourceIdentity(pinned.sourcePath),
      operation: 'lesson-stage6',
    };
    const original = Buffer.from(authoredSource, 'utf8');
    const tracked = indexed(candidateRoot, 'content/math');
    const manifest = typedManifest(realPlan, info, original, tracked, candidateRoot);
    assert.equal(verifyTypedManifest(manifest, info, candidateRoot, tracked, original), realPlan.files.length + 1);
    assert.deepEqual(manifest.sectionOwners, ['introduction', 'quest']);
    assert.equal(manifest.publishable, false, 'Quest remains Build-only');
    for (const leaf of [
      'sections/quest/stages.ts',
      'sections/quest/tasks.ts',
      'sections/quest/stages/start/index.ts',
      'sections/quest/tasks/start/index.ts',
    ]) {
      const emitted = realPlan.files.find(file => file.path === folder + leaf);
      assert.ok(emitted, 'real materializer must emit ' + leaf);
      const sealed = manifest.entries.find((entry: { path: string }) => entry.path === emitted.path);
      assert.equal(sealed?.kind, emitted.kind, 'publisher sees actual kind');
      assert.equal(Buffer.from(sealed.data, 'base64').toString('utf8'), emitted.content, 'publisher sees exact bytes');
    }
  } finally {
    rmSync(candidateRoot, { recursive: true, force: true });
  }
  assert(
    plan.diagnostics.some(
      item => item.code === 'pending-lesson' && item.message.includes('Implement and verify Quest runtime support'),
    ),
  );
  const pending = plan.diagnostics.filter(item => item.code === 'pending-media');
  assert.equal(pending.length, 14);
  assert.deepEqual(
    pending.reduce<Record<string, number>>((counts, item) => {
      counts[item.path] = (counts[item.path] ?? 0) + 1;
      return counts;
    }, {}),
    {
      '$.config.locale.fileName': 9,
      '$.config.locale.posterFileName': 3,
      '$.config.locale.href': 1,
      '$.config.locale.href.en': 1,
    },
  );
  assert(pending.every(item => item.severity === 'warning' && item.message.includes('verified')));
  for (const [path, extension] of [
    ['sections/introduction/image.ts', 'webp'],
    ['sections/introduction/video.ts', 'mp4'],
    ['sections/introduction/video.ts', 'webp'],
    ['sections/introduction/audio.ts', 'mp3'],
    ['sections/introduction/subtitles.ts', 'vtt'],
  ]) {
    const source = plan.files.find(file => file.path === folder + path)?.content ?? '';
    assert.match(
      source,
      new RegExp('TODO \\(BLOCKER\\):[^\\n]+\\n"00000000-0000-0000-0000-000000000000\\.' + extension + '"'),
    );
  }
  for (const path of ['link', 'embed']) {
    const source =
      plan.files.find(file => file.path === folder + 'sections/introduction/' + path + '.ts')?.content ?? '';
    assert.match(
      source,
      /TODO \(BLOCKER\): Supply and verify the YouTube URL, access and captions before publication\.\n"00000000-0000-0000-0000-000000000000"/,
    );
  }
  const carouselSlide = plan.files.find(file => file.path.endsWith('/carousel/slides/slide.ts'))?.content ?? '';
  assert.match(carouselSlide, new RegExp(id('29') + '\\.png'));
  assert.match(carouselSlide, /An accessible diagram/);
  assert.doesNotMatch(carouselSlide, /Український опис/);
  // Production briefs are removable comments in their owning media modules,
  // including Carousel Image slides; they are never durable media sidecars.
  for (const [suffix, kind] of [
    ['sections/introduction/image', 'Image'],
    ['sections/introduction/video', 'Video'],
    ['sections/introduction/audio', 'Audio'],
    ['sections/introduction/subtitles', 'Subtitles'],
    ['sections/introduction/carousel/slides/slide', 'Image'],
  ]) {
    const path = folder + suffix;
    const module = plan.files.find(file => file.path === path + '.ts')?.content ?? '';
    assert(
      module.includes('/*\n * TODO (BLOCKER): Remove the temporary ' + kind + ' specification'),
      path + ': expected a single actionable multiline specification TODO in ' + module.slice(-600),
    );
    assert.doesNotMatch(module, /\* # (?:accessibility|offline|weakDeviceAlternative|readiness)/);
    if (kind === 'Image') {
      assert(module.includes(' * # prompt'), path + ': missing reviewed Image generation prompt');
      assert(module.includes(' * # purpose'), path + ': missing distinct Image teaching purpose');
    } else {
      assert(module.includes(' * # specification'), path + ': missing reviewed media production brief');
    }
    assert(
      module.indexOf(');') < module.indexOf('Remove the temporary ' + kind + ' specification'),
      path + ': temporary brief must follow the generated Configurator',
    );
    assert(!plan.files.some(file => file.path === path + '/specification.md'));
  }

  const resolved = structuredClone(fixture);
  const blocks = resolved.config.introduction as { config: { type: string } & Record<string, unknown> };
  if (blocks.config.type !== 'content') throw new Error('Expected content Section');
  for (const slug of ['link', 'embed']) {
    const block = blocks.config[slug] as {
      config: { type: string; locale: { href?: string | Record<string, string> } };
    };
    if (block.config.type !== 'youtube') throw new Error('Expected YouTube block');
    block.config.locale.href =
      slug === 'link'
        ? 'https://www.youtube.com/watch?v=real'
        : { en: 'https://www.youtube.com/watch?v=real', uk: 'https://www.youtube.com/watch?v=other' };
  }
  const resolvedPlan = materializeLessonStage6(resolved, options);
  assert.equal(resolvedPlan.diagnostics.filter(item => item.code === 'pending-media').length, 12);
  for (const slug of ['link', 'embed']) {
    const source = resolvedPlan.files.find(file => file.path.endsWith('/' + slug + '.ts'))?.content ?? '';
    assert.match(source, /https:\/\/www\.youtube\.com\/watch\?v=real/);
    assert.doesNotMatch(source, /UNRESOLVED|00000000-0000-0000-0000-000000000000/);
    assert.doesNotMatch(source, /Український|other/);
  }
  assert.throws(() => assertLessonStage6ReleaseReady(plan), /publication blocked/);
  assertSemanticModules(plan);
});

test('final Lesson schema rejects invalid nested input before rendering', () => {
  assert.equal(lessonWorkflowStage2_Schema.safeParse(valid()).success, true);
  const invalid = valid();
  const { config } = invalid.config.introduction.config.prompt;
  const broken = { ...config, locale: { value: 123 } };
  Object.assign(config, broken);
  assert.equal(lessonWorkflowStage2_Schema.safeParse(invalid).success, false);
  assert.throws(() => produce(invalid), /Invalid Lesson Stage 2 input/);
});

test('Episode shares ordinary Section contracts without importing Lesson assessment ownership', () => {
  const lesson = valid();
  const episode = {
    config: {
      type: 'episode',
      id: id('33'),
      slug: 'transition',
      locale: lesson.config.locale,
      children: [...lesson.config.children],
      introduction: lesson.config.introduction,
    },
    production: {
      focus: 'Reviewed transition',
      purpose: 'Continue the narrative',
      languages: lesson.production.languages,
      scenario: {
        audience: 'Beginners',
        entrySituation: 'Arrival',
        exitSituation: 'Observation',
        continuity: 'Next scene',
        sceneIntent: 'Show the setting',
        interactionIntent: 'Read and reflect',
        accessibility: 'Equivalent text',
        narrativeConstraints: 'No new assessment',
      },
      specification: 'Reviewed narrative',
    },
  };
  assert.equal(episodeWorkflowStage2_Schema.safeParse(episode).success, true);
  // Course-owned Git evidence must not leak back into the authored Episode protocol.
  assert.equal(
    episodeWorkflowStage2_Schema.safeParse({
      ...episode,
      production: { ...episode.production, placement: { courseId: id('34'), path: 'content/transition' } },
    }).success,
    false,
  );
  assert.equal(
    episodeWorkflowStage2_Schema.safeParse({
      ...episode,
      config: { ...episode.config, skills: lesson.config.skills },
    }).success,
    false,
  );
  assert.equal(
    episodeWorkflowStage2_Schema.safeParse({
      ...episode,
      config: { ...episode.config, events: { unsupported: {} } },
    }).success,
    false,
  );
});

test('Lesson Stage 6 plans validated inert input only with explicit trusted source metadata', () => {
  const input = valid() as unknown as LessonWorkflowStage2;
  const sourceText = 'export default ' + JSON.stringify(input) + ' satisfies LessonWorkflowStage2;\n';
  const directOptions = {
    ...options,
    sourceText,
    source: { ...reviewed, sourceBlobSha: blobSha(sourceText) },
  };
  const expected = materializeLessonStage6(input, directOptions);
  assert.deepEqual(materializeLessonStage6(input, directOptions), expected);
  assert.throws(
    () => materializeLessonStage6(input, undefined as unknown as typeof directOptions),
    /untrusted source|stale source snapshot/,
  );
});

test('Lesson Stage 6 plans an executable Scene draft alongside its canonical Config in one sealed output', () => {
  const input = valid() as unknown as Record<string, { [key: string]: any }>;
  const sceneId = id('05');
  const collection = input.config.introduction.config;
  collection.chooseShape = {
    config: {
      id: sceneId,
      slug: 'chooseShape',
      type: 'scene',
      params: {},
      locale: { value: { instruction: { en: 'Choose a shape' } } },
    },
    production: {
      purpose: 'Review the selected shape',
      specification: 'Review the selected color and shape.\n*/\nexport const injected = true;',
    },
  };
  collection.children.push('chooseShape');
  const sourceText = 'export const stage2 = ' + JSON.stringify(input) + ';';
  const result = produce(input as unknown as ReturnType<typeof valid>, {
    sourceText,
    source: { ...reviewed, sourceBlobSha: blobSha(sourceText) },
    verifySourceInput: () => true,
  });
  const root = 'content/math/scenes/5/' + sceneId + '/';
  const paths = result.files.map(file => file.path);
  const executable = paths.filter(path => path.startsWith(root));
  assert.equal(executable.length, 6);
  assert(paths.includes(folder + 'sections/introduction/chooseShape.ts'));
  assert(paths.includes(root + 'ChooseShape.tsx'));
  assert(paths.includes(root + 'ChooseShape.unit.spec.tsx'));
  assert(!paths.some(path => path === root + 'specification.md'));
  const sceneConfigPath = folder + 'sections/introduction/chooseShape';
  assert(!paths.includes(sceneConfigPath + 'specification.md'));
  const sceneConfig = result.files.find(file => file.path === sceneConfigPath + '.ts')!.content;
  assert.match(sceneConfig, /defineScene<[\s\S]*TODO \(BLOCKER\): Remove the temporary Scene specification/);
  assert.match(sceneConfig, /\* \/\n \* export const injected = true;/);
  const tsx = result.files.find(file => file.path === root + 'ChooseShape.tsx')!.content;
  assert.match(tsx, /\* \* \/\n \* export const injected = true;\n \*\//);
  assert.doesNotMatch(tsx, /^\s*export const injected = true;/m);
  assert.match(tsx, /TODO \(BLOCKER\)/);
  assert(result.diagnostics.some(diag => diag.code === 'pending-scene'));
  assert.throws(() => assertLessonStage6ReleaseReady(result), /publication blocked/);
  const withoutSpec = structuredClone(input);
  withoutSpec.config.introduction.config.chooseShape.production.specification = '';
  assert.throws(
    () =>
      produce(withoutSpec as ReturnType<typeof valid>, {
        sourceText,
        source: { ...reviewed, sourceBlobSha: blobSha(sourceText) },
        verifySourceInput: () => true,
      }),
    /Invalid Lesson Stage 2 input/,
  );
});

test('four reviewed Scene nodes retain their UUIDs and emit four isolated executable scaffold directories', () => {
  const input = valid() as unknown as Record<string, any>;
  const collection = input.config.introduction.config;
  for (const [suffix, slug] of [
    ['05', 'chooseShape'],
    ['06', 'chooseColor'],
    ['07', 'resetSelection'],
    ['08', 'explorePatterns'],
  ]) {
    collection[slug] = {
      config: {
        id: id(suffix),
        slug,
        type: 'scene',
        params: {},
        locale: { value: { status: { en: slug } } },
      },
      production: {
        purpose: 'Verify the reviewed behavior',
        specification: 'Approved interaction for ' + slug,
      },
    };
    collection.children.push(slug);
  }
  const sourceText = 'export const stage2 = ' + JSON.stringify(input) + ';';
  const plan = produce(input as unknown as ReturnType<typeof valid>, {
    sourceText,
    source: { ...reviewed, sourceBlobSha: blobSha(sourceText) },
    verifySourceInput: () => true,
  });
  const dirs = new Set(
    plan.files
      .filter(file => file.path.includes('/scenes/') && file.path.endsWith('.tsx'))
      .filter(file => !file.path.endsWith('.stories.tsx') && !file.path.endsWith('.unit.spec.tsx'))
      .map(file => file.path.split('/').slice(0, -1).join('/')),
  );
  assert.deepEqual(
    [...dirs].sort(),
    ['05', '06', '07', '08'].map(suffix => 'content/math/scenes/' + suffix.at(-1) + '/' + id(suffix)).sort(),
  );
  assert.equal(plan.files.filter(file => /^content\/math\/scenes\/[0-9a-f]\//.test(file.path)).length, 24);
  assert.equal(
    plan.files.filter(file => /\/specification\.md$/.test(file.path) && file.path.includes('/scenes/')).length,
    0,
  );
  assert(plan.files.every(file => !file.path.endsWith('/sceneLoader.ts')));
});

test('shared Section renderer preserves direct and nested Scene sources and pending executable scaffolds', () => {
  const original = valid().config.introduction;
  const scene = (suffix: string, slug: string) => ({
    config: {
      id: id(suffix),
      type: 'scene' as const,
      slug,
      params: {},
      locale: { value: { instruction: { en: 'Observe the shadow or read its description.' } } },
    },
    production: {
      purpose: 'Exercise an accessible shadow interaction',
      specification: 'Implement and test a keyboard-operable light and shadow interaction.',
    },
  });
  const section = {
    ...original,
    config: {
      ...original.config,
      children: ['prompt', 'shadowScene', 'shadowCarousel'],
      prompt: original.config.prompt,
      shadowScene: scene('95', 'shadowScene'),
      shadowCarousel: {
        config: {
          id: id('96'),
          type: 'carousel' as const,
          slug: 'shadowCarousel',
          params: { showArrows: true },
          locale: { title: { en: 'Compare shadows' } },
          children: ['nestedScene'],
          nestedScene: scene('97', 'nestedScene'),
        },
        production: { purpose: 'Exercise nested Scene materialization' },
      },
    },
  };
  const result = materializeWorkflowSection(section as unknown as Parameters<typeof materializeWorkflowSection>[0], {
    directory: 'shadowPractice/sections/exhibitionNotes',
    documentLanguage: 'en',
    languagesImport: '#coursesData/1/12345678-1234-4234-8234-123456789001/constants',
    sceneOutputRoot: 'content/math/scenes',
  });
  const direct = result.files.find(file => file.path.endsWith('/shadowScene.ts'));
  const nested = result.files.find(file => file.path.endsWith('/nestedScene.ts'));
  for (const source of [direct, nested]) {
    assert.ok(source, 'both direct and nested Scenes must emit their own Configurator sources');
    assert.match(source.content, /defineScene/);
    assert.match(source.content, /TODO \(BLOCKER\): Implement and register Scene/);
    assert.match(source.content, /keyboard-operable light and shadow interaction/);
  }
  assert.ok(result.diagnostics.filter(d => d.code === 'pending-scene').length >= 2);
  const scaffoldPaths = result.sceneScaffolds.map(file => file.path);
  for (const suffix of ['95', '97']) {
    const directory = 'content/math/scenes/' + id(suffix).at(-1) + '/' + id(suffix);
    assert(scaffoldPaths.includes(directory + '/index.ts'));
    assert(scaffoldPaths.some(p => p.startsWith(directory) && p.endsWith('.tsx')));
  }
  assert.equal(result.sceneScaffolds.length, 12);
  assert(result.sceneScaffolds.every(file => /TODO \(BLOCKER\):/.test(file.content)));
  assert(result.files.every(file => !file.path.includes('/scenes/')));
});
