import css from '@eslint/css';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-plugin-prettier';

export const cssConfig = defineConfig([
    {
        extends: ['css/recommended'],
        files: ['**/*.css'],
        language: 'css/css',
        plugins: { css, prettier },
        rules: {
            'prettier/prettier': 'error',
        },
    },
]);
