import markdown from '@eslint/markdown';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-plugin-prettier';

export const markdownConfig = defineConfig([
    {
        extends: ['markdown/recommended'],
        files: ['**/*.md'],
        language: 'markdown/gfm',
        plugins: { markdown, prettier },
        rules: {
            'prettier/prettier': 'error',
        },
    },
]);
