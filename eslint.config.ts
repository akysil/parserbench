import { eslintConfig } from 'axym/eslint';

// ESLint finds this file by name and loads its default export.
export default eslintConfig({ ignores: ['results.json'] });
