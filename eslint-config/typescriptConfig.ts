import path from 'node:path';

import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import perfectionist from 'eslint-plugin-perfectionist';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sortDestructureKeys from 'eslint-plugin-sort-destructure-keys';
import tsdoc from 'eslint-plugin-tsdoc';
import tseslint from 'typescript-eslint';

import { NO_CONST_IN_DESCRIBE, NO_INLINE_HTML } from './CONSTANTS.ts';

const sortOptions = { ignoreCase: true, order: 'asc', type: 'natural' } as const;

export const typescriptConfig = defineConfig([
    {
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked, tseslint.configs.stylisticTypeChecked],
        files: ['**/*.ts'],
        languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: path.dirname(import.meta.dirname) } },
        plugins: {
            perfectionist,
            'simple-import-sort': simpleImportSort,
            'sort-destructure-keys': sortDestructureKeys,
            tsdoc,
        },
        rules: {
            '@typescript-eslint/explicit-function-return-type': 'error',
            '@typescript-eslint/explicit-module-boundary-types': 'error',
            '@typescript-eslint/member-ordering': [
                'error',
                {
                    default: {
                        memberTypes: [
                            'private-static-field',
                            'protected-static-field',
                            'public-static-field',
                            'private-instance-field',
                            'protected-instance-field',
                            'public-instance-field',
                            'constructor',
                            'public-instance-method',
                            'protected-instance-method',
                            'private-instance-method',
                            'public-static-method',
                            'protected-static-method',
                            'private-static-method',
                        ],
                        order: 'alphabetically',
                    },
                    interfaces: { order: 'alphabetically' },
                },
            ],
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/no-floating-promises': ['error', { ignoreIIFE: true, ignoreVoid: true }],
            '@typescript-eslint/no-invalid-void-type': 'error',
            '@typescript-eslint/no-shadow': 'error',
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
            '@typescript-eslint/prefer-enum-initializers': 'error',
            '@typescript-eslint/prefer-literal-enum-member': 'error',
            '@typescript-eslint/prefer-nullish-coalescing': 'error',
            '@typescript-eslint/prefer-optional-chain': 'error',
            '@typescript-eslint/restrict-template-expressions': 'off',
            '@typescript-eslint/switch-exhaustiveness-check': 'error',
            '@typescript-eslint/unified-signatures': 'error',
            'arrow-body-style': ['error', 'as-needed'],
            complexity: ['error', 15],
            eqeqeq: 'error',
            'no-alert': 'error',
            'no-console': 'error',
            'no-debugger': 'error',
            'no-multi-assign': 'error',
            'no-shadow': 'off',
            'no-throw-literal': 'error',
            'no-undef-init': 'error',
            'object-shorthand': ['error', 'always'],
            'perfectionist/sort-enums': ['error', sortOptions],
            'perfectionist/sort-interfaces': ['error', sortOptions],
            'perfectionist/sort-intersection-types': ['error', sortOptions],
            'perfectionist/sort-object-types': ['error', sortOptions],
            'perfectionist/sort-objects': ['error', sortOptions],
            'perfectionist/sort-union-types': ['error', sortOptions],
            'prefer-destructuring': 'error',
            'simple-import-sort/exports': 'error',
            'simple-import-sort/imports': [
                'error',
                {
                    groups: [['^\\^@'], ['^node:'], ['^@?\\w'], ['^\\.\\.(?!/?$)', '^\\.\\./?$'], ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'], ['^.+\\.s?css$']],
                },
            ],
            'sort-destructure-keys/sort-destructure-keys': 'error',
            'spaced-comment': ['error', 'always', { block: { balanced: true } }],
            'tsdoc/syntax': 'error',
        },
    },
    {
        files: ['**/*.ts'],
        ignores: ['**/*.spec.ts'],
        rules: {
            'no-restricted-syntax': ['error', NO_INLINE_HTML],
        },
    },
    {
        files: ['**/*.spec.ts'],
        rules: {
            'no-restricted-syntax': ['error', NO_CONST_IN_DESCRIBE],
        },
    },
]);
