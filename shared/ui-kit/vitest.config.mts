import { fileURLToPath } from 'node:url';
import { defineConfig, configDefaults } from 'vitest/config';
export default defineConfig({
  resolve: {
    alias: {
      '#utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '#widgets': fileURLToPath(new URL('./src/components/widgets', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: [
      'src/**/*.spec.ts',
      'src/**/*.spec.tsx',
      'scripts/**/*.spec.ts',
      'scripts/**/*.spec.tsx',
      'data/**/*.spec.ts',
      'data/**/*.spec.tsx',
    ],
    exclude: [...configDefaults.exclude],
    setupFiles: ['./src/testing/setup.ts'],
    restoreMocks: true,
    clearMocks: true,
    css: true,
  },
});
