import { defineConfig, globalIgnores } from 'eslint/config';

import { cssConfig, htmlConfig, jsonConfig, markdownConfig, typescriptConfig, ymlConfig } from './eslintConfig';

export default defineConfig([
    globalIgnores(['coverage', 'dist', 'package-lock.json', 'results.json']),
    typescriptConfig,
    jsonConfig,
    markdownConfig,
    cssConfig,
    ymlConfig,
    htmlConfig,
]);
