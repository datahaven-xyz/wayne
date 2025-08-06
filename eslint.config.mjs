import { defineConfig, globalIgnores } from 'eslint/config';
import reactCompiler from 'eslint-plugin-react-compiler';
import tseslint from 'typescript-eslint';

export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
  },
  tseslint.configs.base,
  {
    plugins: {
      'react-compiler': reactCompiler,
    },
    rules: {
      'react-compiler/react-compiler': 'error',
    },
  },
  globalIgnores(['.next/*', 'tests/*', 'playwright-report/*']),
]);
