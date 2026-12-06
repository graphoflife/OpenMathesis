// @ts-check
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/** Packages that must stay pure TypeScript: no DOM, no React, injected clock and RNG (PLAN.md 6). */
const PURE = [
  'packages/core/**',
  'packages/engine/**',
  'packages/pack-sdk/**',
  'packages/exam/**',
  'packages/ink/**',
  'packages/world/**',
  'packages/pictures/**',
  'packs/**',
]

/** Browser packages that must not depend on the engine or the app (PLAN.md 6). */
const VIEW = ['packages/ui/**', 'packages/widgets/**']

export default defineConfig(
  {
    ignores: [
      '**/dist/**',
      '**/dev-dist/**',
      '**/coverage/**',
      '**/test-results/**',
      '**/playwright-report/**',
      '.claude/worktrees/**',
      // Example packs are written like third-party packs, outside the workspace's tsconfigs.
      'docs/examples/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ['vitest.config.ts'] },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    files: PURE,
    rules: {
      'no-restricted-properties': [
        'error',
        { object: 'Math', property: 'random', message: 'Pure code gets a seeded RNG injected.' },
        { object: 'Date', property: 'now', message: 'Pure code gets the clock injected.' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: 'Pure code gets the clock injected.',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['react', 'react/*', 'react-dom', 'react-dom/*'],
              message: 'Pure packages must not use React.',
            },
            {
              group: ['@openmathesis/ui', '@openmathesis/widgets', '@openmathesis/app'],
              message: 'Pure packages must not depend on view packages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: VIEW,
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@openmathesis/engine', '@openmathesis/app'],
              message: 'View packages must not know the engine or the app.',
            },
          ],
        },
      ],
    },
  },
)
