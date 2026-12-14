import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

import { CONSTANTS } from './CONSTANTS';
import { LABELS } from './LABELS';

const { INDEX, README, STYLESHEET, STYLESHEET_IMPORT } = CONSTANTS;
const { MISSING_STYLESHEET } = LABELS;
const source = new URL('../../site/', import.meta.url);
const output = new URL('../../dist/site/', import.meta.url);
const page = readFileSync(new URL(INDEX, source), 'utf8');
const stylesheet = readFileSync(new URL(STYLESHEET, source), 'utf8');
const standalonePage = page.replace(STYLESHEET_IMPORT, () => stylesheet.trimEnd());

if (standalonePage === page) {
    throw new Error(MISSING_STYLESHEET);
}

rmSync(output, { force: true, recursive: true });
cpSync(source, output, { filter: (path) => !path.endsWith(README), recursive: true });
writeFileSync(new URL(INDEX, output), standalonePage);
