import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';

const importGroups = {
  sideEffects: ['^\\u0000'],
  externalPackages: ['^node:', '^@?\\w'],
  monorepoPackages: ['^@bazaro/'],
  localFiles: ['^\\.'],
};

export default defineConfig([
  globalIgnores([
    '**/dist/',
    '**/coverage/',
    '**/playwright-report/',
    '**/test-results/',
    '**/.next/',
    '**/.turbo/',
    '**/next-env.d.ts',
    'planning/',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': ['error', { groups: Object.values(importGroups) }],
      'simple-import-sort/exports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  prettier,
]);
