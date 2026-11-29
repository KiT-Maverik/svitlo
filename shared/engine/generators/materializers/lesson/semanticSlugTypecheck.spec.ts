import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';
import test from 'node:test';

import ts from 'typescript';

import { materializeContentSection } from '../contentSection/contentSection';
import { flattenSingleSourceModule } from '../sourceLayout';
import { materializeText } from '../text/materializeText';
import { materializeLesson } from './lesson';

/**
 * Compile actual emitted Lesson → Section → Text modules against the public
 * Engine Build entrypoint. Syntax transpilation does not check literal keys.
 * Deliberately invalid keys are compiled WITHOUT @ts-expect-error, and must
 * produce semantic diagnostics while valid keys produce none.
 */
const uuid = (n: number): string => '70000000-0000-4000-8000-' + String(n).padStart(12, '0');

function engineRoot(): string {
  for (let candidate = process.cwd(); ; candidate = path.dirname(candidate)) {
    if (fs.existsSync(path.join(candidate, 'build.ts')) && fs.existsSync(path.join(candidate, 'tsconfig.json')))
      return candidate;
    if (candidate === path.dirname(candidate)) break;
  }
  for (let candidate = __dirname; ; candidate = path.dirname(candidate)) {
    if (fs.existsSync(path.join(candidate, 'build.ts')) && fs.existsSync(path.join(candidate, 'tsconfig.json')))
      return candidate;
    if (candidate === path.dirname(candidate)) break;
  }
  throw new Error('Could not locate Engine source root');
}

const scenarios = [
  { label: 'zero Sections', sections: [] as { slug: string; blocks: string[] }[] },
  { label: 'one empty Section', sections: [{ slug: 'introduction', blocks: [] }] },
  { label: 'one Section and Block', sections: [{ slug: 'introduction', blocks: ['prompt'] }] },
  {
    label: 'multiple Sections and Blocks',
    sections: [
      { slug: 'introduction', blocks: ['prompt'] },
      { slug: 'reflection', blocks: ['first', 'second'] },
    ],
  },
];

test('zero, one and multiple generated child maps preserve exact slugs in TypeScript', () => {
  const engine = engineRoot();
  const tempRoot = fs.mkdtempSync(path.join(engine, '.lesson-slug-typecheck-'));
  try {
    const inputs: string[] = [];
    const aliases: Record<string, string[]> = {};
    let expectedNegatives = 0;

    for (const [index, scenario] of scenarios.entries()) {
      const lessonId = uuid(index * 100 + 1);
      const source = {
        id: lessonId,
        slug: 'basics',
        type: 'lesson' as const,
        skills: [] as string[],
        params: {
          languages: ['en'],
          quizRequiredForCompletion: false,
          sections: { allowNavigation: true, allowSkipping: true, showIndexes: true },
        },
        locale: { title: { en: 'Basics' } },
        children: scenario.sections.map(item => item.slug),
        ...Object.fromEntries(scenario.sections.map((item, sectionIndex) => [
          item.slug,
          {
            id: uuid(index * 100 + sectionIndex * 10 + 2),
            slug: item.slug,
            type: 'content',
            params: {},
            locale: { title: { en: item.slug }, navigationLabel: String(sectionIndex + 1) },
            children: item.blocks,
            ...Object.fromEntries(item.blocks.map((slug, blockIndex) => [
              slug,
              {
                id: uuid(index * 100 + sectionIndex * 10 + blockIndex + 3),
                slug,
                type: 'text',
                params: {},
                locale: { value: { en: 'Read ' + slug } },
              },
            ])),
          },
        ])),
      };

      const produced = materializeLesson(source as Parameters<typeof materializeLesson>[0], {
        documentLanguage: 'en',
        renderSection: (config, options) =>
          materializeContentSection(config as Parameters<typeof materializeContentSection>[0], {
            ...options,
            renderContentBlock: (block, childOptions) =>
              flattenSingleSourceModule(
                materializeText(block as Parameters<typeof materializeText>[0], {
                  directory: childOptions.directory,
                  documentLanguage: childOptions.documentLanguage,
                  languagesImport: childOptions.languagesImport,
                }),
                childOptions.directory,
              ),
          }),
      });

      const scenarioDir = path.join(tempRoot, 'case' + index);
      for (const file of produced.files.filter(file => file.kind === 'typescript')) {
        const dest = path.join(scenarioDir, file.path);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, file.content);
        inputs.push(dest);
      }

      const languageAlias = '#lessonsData/' + lessonId.slice(-1) + '/' + lessonId + '/constants';
      aliases[languageAlias] = [path.join(scenarioDir, 'constants.ts')];

      const positive = ['import { basics } from "./index";', 'void basics.slug;'];
      const negative = ['import { basics } from "./index";', 'void basics.nonexistentSection;'];
      expectedNegatives++;

      if (scenario.sections.length) {
        positive.push('import { ' + scenario.sections.map(item => item.slug).join(', ') + ' } from "./sections";');
        negative.push('import { ' + scenario.sections.map(item => item.slug).join(', ') + ' } from "./sections";');
      }
      for (const item of scenario.sections) {
        positive.push('void basics.' + item.slug + ';', 'void ' + item.slug + '.slug;');
        negative.push('void ' + item.slug + '.nonexistentBlock;');
        expectedNegatives++;
        for (const block of item.blocks) positive.push('void ' + item.slug + '.' + block + '.slug;');
      }

      for (const [name, code] of [['positive', positive], ['negative', negative]] as const) {
        const file = path.join(scenarioDir, name + '.ts');
        fs.writeFileSync(file, code.join('\n') + '\n');
        inputs.push(file);
      }
    }

    const read = ts.readConfigFile(path.join(engine, 'tsconfig.json'), ts.sys.readFile);
    if (read.error) throw new Error(ts.flattenDiagnosticMessageText(read.error.messageText, '\n'));
    const parsed = ts.parseJsonConfigFileContent(read.config, ts.sys, engine);
    assert.equal(parsed.errors.length, 0);
    const options: ts.CompilerOptions = {
      ...parsed.options,
      noEmit: true,
      baseUrl: engine,
      paths: {
        ...parsed.options.paths,
        '@svitlo/engine/build': ['build.ts'],
        ...aliases,
      },
    };
    const program = ts.createProgram(inputs, options);
    const errors = ts.getPreEmitDiagnostics(program).filter(d => d.category === ts.DiagnosticCategory.Error);
    const describe = (d: ts.Diagnostic): string =>
      (d.file ? path.relative(engine, d.file.fileName) + ': ' : '') +
      'TS' + d.code + ' ' + ts.flattenDiagnosticMessageText(d.messageText, '\n');
    const unexpected = errors.filter(d => !d.file?.fileName.endsWith(path.sep + 'negative.ts'));
    assert.deepEqual(unexpected.map(describe), [], 'valid generated keys and modules must typecheck');
    const negatives = errors.filter(d => d.file?.fileName.endsWith(path.sep + 'negative.ts'));
    assert.equal(negatives.length, expectedNegatives, 'each non-existent child slug must fail TypeScript compilation');
    assert(
      negatives.every(d => d.code === 2339 || d.code === 2551),
      'wrong slug names must produce property-not-found diagnostics: ' + negatives.map(describe).join('\n'),
    );
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
