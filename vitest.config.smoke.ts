import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

// ts-unused-exports:disable-next-line
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    exclude: ['tests/e2e/**', 'src/**', 'tests/integration/**'],
    include: ['tests/smoke/**/*.test.ts'],
  },
});
