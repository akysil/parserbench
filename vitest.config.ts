import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        coverage: {
            enabled: true,
            // Browser code: the harness test runs it in Chromium, out of Node coverage's sight.
            exclude: ['**/*.browser.ts'],
            include: ['src/**/*.ts'],
            thresholds: { branches: 100, functions: 100, lines: 100, statements: 100 },
        },
        globals: true,
        restoreMocks: true,
        setupFiles: ['./vitest.setup.ts'],
    },
});
