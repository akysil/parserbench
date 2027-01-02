import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

import { generateFixture } from '../../src/generateFixture';
import { readResults } from '../../src/updateResults';

import { CONSTANTS } from './CONSTANTS';
import { LABELS } from './LABELS';
import { renderResults } from './renderResults';

const { INDEX, README, RESULTS, STYLESHEET, STYLESHEET_IMPORT } = CONSTANTS;
const { MISSING_SLOT } = LABELS;
const source = new URL('../../site/', import.meta.url);
const output = new URL('../../dist/site/', import.meta.url);
const page = readFileSync(new URL(INDEX, source), 'utf8');
const stylesheet = readFileSync(new URL(STYLESHEET, source), 'utf8');

for (const slot of [STYLESHEET_IMPORT, RESULTS]) {
    if (!page.includes(slot)) throw new Error(`${MISSING_SLOT}: ${slot}`);
}

const stored = readResults();
const { csv, fixtureSha, rowCount } = generateFixture();
const results = renderResults({ ...stored, fixture: { bytes: Buffer.byteLength(csv), fixtureSha, rowCount } });
const standalonePage = page.replace(STYLESHEET_IMPORT, () => stylesheet.trimEnd()).replace(RESULTS, () => results);

rmSync(output, { force: true, recursive: true });
cpSync(source, output, { filter: (path) => !path.endsWith(README), recursive: true });
writeFileSync(new URL(INDEX, output), standalonePage);
