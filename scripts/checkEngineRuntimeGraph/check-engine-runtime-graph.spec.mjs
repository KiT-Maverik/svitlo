import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { checkEngineRuntimeGraph } from './check-engine-runtime-graph.mjs';

function createFixture(t, files) {
  const root = mkdtempSync(join(tmpdir(), 'svitlo-engine-runtime-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [path, content] of Object.entries(files)) {
    const target = join(root, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
  return join(root, 'runtime.ts');
}

test('type-only references do not pull authoring modules into the browser graph', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export type { Authoring } from './authoring';\nexport const safe = true;\n",
    'authoring.ts': "import { readFileSync } from 'node:fs';\nexport type Authoring = typeof readFileSync;\n",
  });
  assert.ok((await checkEngineRuntimeGraph(entry)) >= 1);
});

test('rejects transitive Node dependencies behind re-export barrels', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { value } from './barrel';\n",
    'barrel.ts': "export { value } from './authoring';\n",
    'authoring.ts': "import { readFileSync } from 'node:fs';\nexport const value = readFileSync;\n",
  });
  await assert.rejects(
    checkEngineRuntimeGraph(entry),
    /Node-only imports in Engine runtime browser bundle|Could not resolve "node:fs"/,
  );
});

test('rejects removed root and build Engine imports behind a nested module', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { value } from './other';\n",
    'other.ts': "import { value } from '@svitlo/engine';\nexport { value };\n",
  });
  await assert.rejects(checkEngineRuntimeGraph(entry), /Engine build\/root imports reached from runtime/);
  const buildEntry = createFixture(t, {
    'runtime.ts': "export { value } from './other';\n",
    'other.ts': "import { value } from '@svitlo/engine/build';\nexport { value };\n",
  });
  await assert.rejects(checkEngineRuntimeGraph(buildEntry), /Engine build\/root imports reached from runtime/);
});

test('accepts Props schemas but rejects corresponding authoring factories', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { skill_Data_Schema } from './configurators/skills/defineSkill/defineSkill.schemas';\n",
    'configurators/skills/defineSkill/defineSkill.schemas.ts': 'export const skill_Data_Schema = { safe: true };\n',
    'configurators/skills/defineSkill/defineSkill.ts': "export const defineSkill = () => 'authoring';\n",
  });
  assert.ok((await checkEngineRuntimeGraph(entry)) >= 1);
  const factoryEntry = createFixture(t, {
    'runtime.ts': "export { defineSkill } from './configurators/skills/defineSkill/defineSkill';\n",
    'configurators/skills/defineSkill/defineSkill.ts': "export const defineSkill = () => 'authoring';\n",
  });
  await assert.rejects(checkEngineRuntimeGraph(factoryEntry), /Build-time modules reached from Engine runtime/);
});

test('rejects Build Context even if the Node import is removed or hidden', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { value } from './configurators/_shared__configurators/buildContext';\n",
    'configurators/_shared__configurators/buildContext.ts': "export const value = 'build-only';\n",
  });
  await assert.rejects(checkEngineRuntimeGraph(entry), /Build-time modules reached from Engine runtime/);
});

test('rejects node:async_hooks transitively in a runtime barrel', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { value } from './barrel';\n",
    'barrel.ts': "export { value } from './authoring';\n",
    'authoring.ts': "import { AsyncLocalStorage } from 'node:async_hooks';\nexport const value = AsyncLocalStorage;\n",
  });
  await assert.rejects(
    checkEngineRuntimeGraph(entry),
    /Node-only imports in Engine runtime browser bundle|Could not resolve "node:async_hooks"/,
  );
});

test('rejects build-only Node dependencies loaded eagerly by a compiled CommonJS barrel', async t => {
  const entry = createFixture(t, {
    'runtime.ts': "export { value } from './consumer.js';\n",
    'consumer.js': "const { safe } = require('./barrel.js');\nexports.value = safe;\n",
    'barrel.js': "Object.assign(exports, require('./buildContext.js'));\nexports.safe = 42;\n",
    'buildContext.js':
      "const { AsyncLocalStorage } = require('node:async_hooks');\nexports.scope = new AsyncLocalStorage();\n",
  });
  await assert.rejects(
    checkEngineRuntimeGraph(entry),
    /Node-only imports in Engine runtime browser bundle|Could not resolve "node:async_hooks"/,
  );
});
