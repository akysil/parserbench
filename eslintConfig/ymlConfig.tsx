import { defineConfig } from 'eslint/config';
import prettier from 'eslint-plugin-prettier';
import yml from 'eslint-plugin-yml';

export const ymlConfig = defineConfig([
    {
        extends: [yml.configs['flat/recommended'], yml.configs['flat/prettier']],
        files: ['**/*.yml'],
        plugins: { prettier },
        rules: {
            'prettier/prettier': 'error',
            'yml/no-empty-mapping-value': 'off', // GitHub Actions `on: pull_request:`
        },
    },
]);
