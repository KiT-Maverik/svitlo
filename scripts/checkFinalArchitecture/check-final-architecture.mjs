import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { discoverWorkspaces, planWorkspaceOperation } from '../runWorkspaceScript/run-workspace-script.mjs';

const root = process.cwd();
// Each executable script lives in a named workflow directory alongside tests and fixtures.
for (const scriptRoot of [
  'scripts',
  'scripts/ci',
  'scripts/textbook-tooling',
  'shared/engine/scripts',
  'shared/ui-kit/scripts',
  'apps/web/scripts',
  'apps/mobile/scripts',
  'apps/desktop/scripts',
]) {
  const directory = resolve(root, scriptRoot);
  if (!existsSync(directory)) continue;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isFile() && /\.(?:mjs|cjs|js|ts|tsx)$/.test(entry.name)) {
      throw new Error('Script must live in a named workflow directory: ' + scriptRoot + '/' + entry.name);
    }
  }
}
function assert(ok, message) {
  if (!ok) throw new Error(message);
}

const rootManifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const platform = JSON.parse(readFileSync(resolve(root, 'apps/platform/package.json'), 'utf8'));
assert(rootManifest.workspaces.includes('apps/*'), 'Platform must be in root npm workspaces');
assert(
  Object.keys(platform.dependencies ?? {}).every(p => !p.startsWith('@svitlo/')),
  'Platform cannot depend on learning apps or shared packages until integration is scoped',
);
// The root E2E aggregator must still include Platform. Production Quality runs
// declared application E2E suites via its manifest-derived matrix instead.
assert(
  rootManifest.scripts?.['test:e2e'] === 'node scripts/runWorkspaceScript/run-workspace-script.mjs test:e2e',
  'Root E2E must aggregate eligible workspaces',
);
assert(
  planWorkspaceOperation(discoverWorkspaces(root), 'test:e2e').selected.includes('@svitlo/platform'),
  'Root E2E must include Platform smoke tests',
);
console.log('Architecture audit: named script workflows and declared Platform E2E coverage verified.');
