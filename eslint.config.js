import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['docs/', '.astro/']),
  js.configs.recommended,
  ts.configs.strict,
  ts.configs.stylistic,
  astro.configs.recommended,
  astro.configs['jsx-a11y-strict'],
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  prettier,
  {
    rules: {
      'arrow-body-style': ['error', 'as-needed'],
      'func-style': ['error', 'expression'],
      'prefer-arrow-callback': 'error',
      curly: ['error', 'multi']
    }
  }
);
