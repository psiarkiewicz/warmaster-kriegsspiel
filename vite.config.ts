import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  cacheDir: 'node_modules/.vite',
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
