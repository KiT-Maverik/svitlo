import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { isDeepStrictEqual } from 'node:util';

import { markdown_Config_Schema } from '../../../configurators/contentBlocks/primitive/defineMarkdown/defineMarkdown.schemas';
import { readDeclarativeDraft } from '../directMaterialization/readDeclarativeDraft';
import { materializeEpisodeSection } from '../episode/materializeEpisodeSection';
import { materializeLessonStage6, materializeWorkflowSection } from '../lesson/materializeStage6';
import { materializeMarkdown, type MarkdownDraftConfig } from './materializeMarkdown';

const id = (suffix: string) => '12345678-1234-4234-8234-1234567890' + suffix;
const skillId = '54f96aba-7db2-48bb-97ae-5ba2f3436095';
const markdown = '**Light and shadow**\n\nThe screen records only unobstructed rays.\n';
const authored = (): MarkdownDraftConfig => ({
  id: id('80'),
  slug: 'shadowMarkdown',
  type: 'markdown',
  params: {},
  locale: { value: { en: markdown, uk: 'Світло та тінь' } },
});
const options = {
  documentLanguage: 'en',
  plannedLanguages: ['en', 'uk'],
  directory: 'sections/exhibitionNotes/blocks/shadowMarkdown',
  languagesImport: '#coursesData/1/12345678-1234-4234-8234-123456789001/constants',
};
const sourceFile = (files: readonly { path: string; content: string }[], suffix: string) =>
  files.find(file => file.path.endsWith(suffix))?.content;

test('canonical Markdown accepts the Reader-shaped null-prototype params without losing source bytes', () => {
  const input = authored();
  const params = Object.assign(Object.create(null), input.params) as NonNullable<MarkdownDraftConfig['params']>;
  const withReaderPrototype = { ...input, params };
  assert.equal(markdown_Config_Schema.safeParse(withReaderPrototype).success, true);
  assert.equal(
    isDeepStrictEqual(markdown_Config_Schema.parse(withReaderPrototype).params, params),
    false,
    'the former isDeepStrictEqual guard rejected a valid prototype-only difference',
  );
  const original = JSON.stringify(withReaderPrototype);
  const plan = materializeMarkdown(withReaderPrototype, options);
  assert.equal(sourceFile(plan.files, '/en.md'), markdown);
  assert.match(sourceFile(plan.files, '/index.ts') ?? '', /readMarkdown\(import\.meta\.url, \["en"\]\)/);
  assert.doesNotMatch(sourceFile(plan.files, '/index.ts') ?? '', /Світло та тінь/);
  assert.ok(plan.diagnostics.some(item => item.code === 'pending-locales'));
  assert.equal(JSON.stringify(withReaderPrototype), original, 'never mutate the approved Config');
  assert.deepEqual(plan, materializeMarkdown(withReaderPrototype, options), 'deterministic TypeScript and Markdown');
});

test('Markdown rejects unknown root and nested authored fields with precise paths', () => {
  const input = authored();
  assert.throws(
    () => materializeMarkdown({ ...input, extra: true } as MarkdownDraftConfig, options),
    /\$\.config\.extra:/,
  );
  assert.throws(
    () => materializeMarkdown({ ...input, params: { ...input.params, extra: true } } as MarkdownDraftConfig, options),
    /\$\.config\.params\.extra:/,
  );
  assert.throws(
    () => materializeMarkdown({ ...input, locale: { ...input.locale, extra: true } } as MarkdownDraftConfig, options),
    /\$\.config\.locale\.extra:/,
  );
  assert.throws(
    () =>
      materializeMarkdown(
        { ...input, locale: { value: { en: markdown, invented: 'Not a language' } } } as MarkdownDraftConfig,
        options,
      ),
    /\$\.config\.locale\.value: mixed locale and non-locale keys/,
  );
});

test('Course-added Section and Episode Section delegate the same Markdown renderer without JSON transport', () => {
  const input = authored();
  const section = {
    config: {
      id: id('81'),
      slug: 'exhibitionNotes',
      type: 'content' as const,
      params: {},
      locale: { title: { en: 'Exhibition notes' }, navigationLabel: 'Notes' },
      children: ['shadowMarkdown'],
      shadowMarkdown: {
        config: { ...input, params: Object.assign(Object.create(null), input.params) },
        production: { purpose: 'Retain reviewed Markdown copy' },
      },
    },
    production: { purpose: 'Explain the shadow exhibit', specification: 'Reviewed explanation' },
  };
  const course = materializeWorkflowSection(section as Parameters<typeof materializeWorkflowSection>[0], {
    directory: 'shadowPractice/sections/exhibitionNotes',
    documentLanguage: 'en',
    languagesImport: options.languagesImport,
    sceneOutputRoot: 'content/math/scenes',
  });
  const episode = materializeEpisodeSection(section, {
    directory: 'transition/sections/exhibitionNotes',
    documentLanguage: 'en',
    languagesImport: options.languagesImport,
  });
  for (const plan of [course, episode]) {
    assert.equal(sourceFile(plan.files, '/shadowMarkdown/en.md'), markdown);
    assert.match(sourceFile(plan.files, '/shadowMarkdown/index.ts') ?? '', /defineMarkdown/);
  }
  assert.equal(JSON.stringify(section.config.shadowMarkdown.config.locale), JSON.stringify(input.locale));
});

test('trusted inert Lesson Reader to Stage 6 preserves Markdown and its null-prototype params', () => {
  const input = {
    config: {
      type: 'lesson' as const,
      id: id('01'),
      slug: 'basics',
      skills: [skillId],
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
          children: ['shadowMarkdown'],
          shadowMarkdown: {
            config: { ...authored(), locale: { value: { en: markdown } } },
            production: { purpose: 'Read the reviewed shadow explanation' },
          },
        },
        production: { purpose: 'Introduce rays and shadows', specification: 'Reviewed sequence' },
      },
    },
    production: {
      languages: { document: 'en', planned: ['en'] },
      methodology: 'Source lesson methodology',
      objective: 'Understand the behavior of a direct light ray',
      depth: 'introductory',
      sequenceReason: 'Concept before practice',
      assessmentEvidence: 'Learner describes the shadow',
      assessment: {
        questionBankRequired: false,
        flashcardBankRequired: false,
        quizSectionRequired: false,
        flashcardsSectionRequired: false,
      },
    },
  };
  const sourceText = [
    "import type { LessonWorkflowStage2 } from '@svitlo/engine/build';",
    'export default ' + JSON.stringify(input, null, 2) + ' satisfies LessonWorkflowStage2;',
    '',
  ].join('\n');
  const parsed = readDeclarativeDraft(sourceText, 'lesson');
  const section = (parsed.config as Record<string, unknown>).introduction as {
    config: { shadowMarkdown: { config: { params: object } } };
  };
  const readerParams = section.config.shadowMarkdown.config.params;
  assert.equal(Object.getPrototypeOf(readerParams), null);
  assert.equal(
    isDeepStrictEqual(markdown_Config_Schema.parse(section.config.shadowMarkdown.config).params, readerParams),
    false,
  );
  const sha = createHash('sha1')
    .update('blob ' + Buffer.byteLength(sourceText) + '\0')
    .update(sourceText)
    .digest('hex');
  const opts = {
    source: {
      sourcePath: 'content/math/data/lessons/1/' + id('01') + '/draft.ts',
      sourceBlobSha: sha,
      sourceCommitSha: '1'.repeat(40),
    },
    sourceText,
    verifySourceInput: (value: unknown) =>
      JSON.stringify(value) === JSON.stringify(readDeclarativeDraft(sourceText, 'lesson')),
    trustedSkillReferences: [
      {
        approved: true as const,
        id: skillId,
        path: '#skillsData/geometry/figures/identify2dShapes',
        exported: 'identify2dShapes',
        sourceSha: 'a'.repeat(40),
      },
    ],
  };
  const plan = materializeLessonStage6(parsed, opts);
  assert.equal(sourceFile(plan.files, '/shadowMarkdown/en.md'), markdown);
  assert.match(sourceFile(plan.files, '/shadowMarkdown/index.ts') ?? '', /readMarkdown/);
  assert.deepEqual(plan, materializeLessonStage6(parsed, opts));
});
