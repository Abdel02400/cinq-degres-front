import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import react from 'eslint-plugin-react';
import tseslint from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import typescriptEslint from '@typescript-eslint/eslint-plugin';

export default tseslint.config(
  { ignores: ['dist'] },
  eslintPluginPrettierRecommended,
  eslintConfigPrettier,
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      typescriptEslint,
      react,
    },
    settings: {
      'import/resolver': {
        typescript: {},
      },
      react: {
        version: 'detect',
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'auto',
        },
      ],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'react/react-in-jsx-scope': 'off',
      'react-hooks/exhaustive-deps': 'off',
      camelcase: 'error',
      quotes: ['error', 'single'],
      'no-duplicate-imports': 'error',
      'linebreak-style': 'off',
      'import/extensions': 'off',
      'import/no-unresolved': 'off',
      'react/jsx-filename-extension': [2, { extensions: ['.js', '.jsx', '.ts', '.tsx'] }],
      indent: ['error', 2],
      'react/jsx-indent': ['error', 2],
      'react/jsx-indent-props': ['error', 2],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'max-len': ['error', 250],
      'prefer-destructuring': ['error', { AssignmentExpression: { array: false } }],
      semi: ['error', 'always'],
      'react/prefer-stateless-function': ['error', { ignorePureComponents: false }],
      'import/prefer-default-export': 'off',
      'no-param-reassign': 'off',
      'no-use-before-define': 'off',
      'no-unused-vars': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/button-has-type': 'off',
      'class-methods-use-this': 'off',
      'no-shadow': 'off',
      'no-plusplus': 'off',
      'jsx-a11y/click-events-have-key-events': 'off',
      'no-prototype-builtins': 'off',
      'react/jsx-no-target-blank': 'off',
      'react/jsx-one-expression-per-line': 'off',
      'react/no-unescaped-entities': 'off',
      'no-underscore-dangle': 'off',
      'react/jsx-boolean-value': 'off',
      'lines-between-class-members': 'off',
      'jsx-a11y/control-has-associated-label': 'off',
      'jsx-a11y/label-has-associated-control': 'off',
      'jsx-a11y/no-static-element-interactions': 'off',
      'jsx-a11y/no-noninteractive-element-interactions': 'off',
      '@typescript-eslint/no-unused-vars': ['error'],
      '@typescript-eslint/no-shadow': ['error'],
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
);
