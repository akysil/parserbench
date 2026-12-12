import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import { defineConfig } from 'eslint/config';
import perfectionist from 'eslint-plugin-perfectionist';
import prettier from 'eslint-plugin-prettier/recommended';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sortDestructureKeys from 'eslint-plugin-sort-destructure-keys';
import tsdoc from 'eslint-plugin-tsdoc';
import tseslint from 'typescript-eslint';

const sortOptions = { ignoreCase: true, order: 'asc', type: 'natural' } as const;
const files = ['**/*.{ts,tsx}'];

export const typescriptConfig = defineConfig([
    {
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked, tseslint.configs.stylisticTypeChecked],
        files,
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        plugins: {
            perfectionist,
            'simple-import-sort': simpleImportSort,
            'sort-destructure-keys': sortDestructureKeys,
            tsdoc,
        },
        rules: {
            '@typescript-eslint/consistent-type-definitions': 'off',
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
            '@typescript-eslint/require-await': 'off',
            '@typescript-eslint/restrict-template-expressions': 'off',
            '@typescript-eslint/switch-exhaustiveness-check': 'error',
            '@typescript-eslint/unified-signatures': 'error',
            'arrow-body-style': ['error', 'as-needed'],
            complexity: ['error', 15],
            eqeqeq: 'error',
            'func-style': ['error', 'declaration', { overrides: { namedExports: 'declaration' } }],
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
                    groups: [
                        ['^\\u0000'],
                        ['^node:', '^(child_process|crypto|fs|path|url|util)(/.*|$)'],
                        ['^@?\\w'],
                        ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                        ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
                    ],
                },
            ],
            'sort-destructure-keys/sort-destructure-keys': 'error',
            'spaced-comment': ['error', 'always', { block: { balanced: true } }],
            'tsdoc/syntax': 'error',
        },
    },
    {
        extends: [vitest.configs.recommended],
        files: ['**/*.test.ts'],
        settings: { vitest: { typecheck: true } },
    },
    {
        extends: [tseslint.configs.disableTypeChecked],
        files: ['*.config.ts', 'eslintConfig/**'],
    },
    {
        extends: [prettier],
        files,
    },
]);
