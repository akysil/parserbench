import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

import { LABELS } from './LABELS';

const { MISSING_STYLESHEET } = LABELS;
const source = new URL('../site/', import.meta.url);
const output = new URL('../dist/site/', import.meta.url);
const page = readFileSync(new URL('index.html', source), 'utf8');
const stylesheet = readFileSync(new URL('styles.css', source), 'utf8');
const standalonePage = page.replace("@import url('./styles.css');", () => stylesheet.trimEnd());

if (standalonePage === page) {
    throw new Error(MISSING_STYLESHEET);
}

rmSync(output, { force: true, recursive: true });
cpSync(source, output, { recursive: true });
writeFileSync(new URL('index.html', output), standalonePage);
