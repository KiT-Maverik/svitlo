import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadConfigFromFile } from 'vite';

import forgeConfig from '../forge.config.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

test('Forge starts the actual Vite renderer at the adapter-approved loopback endpoint', async () => {
  const scripts = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).scripts;
  assert.equal(scripts['app:start:dev'], 'electron-forge start');
  assert.equal(scripts['preapp:start:dev'], 'npm run app:prepare:content');

  const vitePlugin = forgeConfig.plugins.find(plugin => plugin.name === '@electron-forge/plugin-vite');
  assert.ok(vitePlugin, 'Forge must load its Vite plugin');
  const renderer = vitePlugin.config.renderer.find(entry => entry.name === 'main_window');
  assert.ok(renderer, 'Forge must register the expected renderer');
  const loaded = await loadConfigFromFile(
    { command: 'serve', mode: 'development' },
    resolve(root, renderer.config),
    root,
  );
  assert.ok(loaded, 'Vite must load the Forge renderer configuration');
  assert.deepEqual(loaded.config.server, { host: '127.0.0.1', port: 5173, strictPort: true });
});
