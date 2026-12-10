import packageJson from '../package.json';

declare global {
    const PACKAGE_JSON: typeof packageJson;
}
