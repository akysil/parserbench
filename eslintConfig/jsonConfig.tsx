import json from '@eslint/json';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-plugin-prettier';

export const jsonConfig = defineConfig([
    {
        extends: ['json/recommended'],
        files: ['**/*.json'],
        language: 'json/json',
        plugins: { json, prettier },
        rules: {
            'json/sort-keys': ['error', 'asc', { caseSensitive: false, natural: true }], //
            'prettier/prettier': 'error',
        },
    },
]);
