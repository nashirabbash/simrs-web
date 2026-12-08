import { tanstackConfig } from '@tanstack/eslint-config'
import tseslint from 'typescript-eslint'
import {
  javaScript,
  projectPolicy,
  scripts,
  typedScripts,
} from '../be/tooling/eslint/policy.mjs'

export default [
  ...tanstackConfig,
  {
    files: [scripts],
    languageOptions: { parser: tseslint.parser },
    plugins: { '@typescript-eslint': tseslint.plugin },
  },
  {
    files: [javaScript],
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      ...tseslint.configs.disableTypeChecked.languageOptions,
      parserOptions: {
        project: false,
        projectService: false,
        ecmaFeatures: { jsx: true },
      },
    },
  },
  {
    files: [typedScripts],
    languageOptions: {
      parserOptions: { project: false, projectService: true },
    },
  },
  {
    ignores: [
      'public/**',
      'src/components/ui/**',
      'src/hooks/use-highlighted-code.ts',
      'src/hooks/use-mobile.ts',
      'src/lib/highlighter.tsx',
    ],
  },
  {
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/require-await': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  ...projectPolicy('web'),
]
