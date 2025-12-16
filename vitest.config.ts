import { defineConfig } from 'vitest/config';

export default defineConfig({
  appType: 'custom',
  test: {
    dir: 'test',
    coverage: {
      reporter: ['text', 'json', 'html'],
      include: ['src'],
      exclude: ['test', 'node_modules', 'dist'],
    },
  },
});
