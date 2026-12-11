import vitest from '@vitest/eslint-plugin';
import { defineConfig } from 'eslint/config';

export const vitestConfig = defineConfig([
    {
        extends: [vitest.configs.recommended],
        files: ['**/*.test.ts'],
        languageOptions: { globals: vitest.environments.env.globals },
    },
]);
