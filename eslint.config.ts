import { defineConfig, globalIgnores } from 'eslint/config';

import { jsonConfig, typescriptConfig } from './eslintConfig';

export default defineConfig([globalIgnores(['coverage', 'dist', 'package-lock.json']), typescriptConfig, jsonConfig]);
