import { defineConfig, globalIgnores } from 'eslint/config';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

import { conventionsConfig } from './eslint-config/conventionsConfig.ts';
import { jsonConfig } from './eslint-config/jsonConfig.ts';
import { typescriptConfig } from './eslint-config/typescriptConfig.ts';

export default defineConfig([
    globalIgnores(['dist/', 'coverage/', 'node_modules/', 'package-lock.json']),
    typescriptConfig,
    conventionsConfig,
    jsonConfig,
    prettierRecommended,
]);
