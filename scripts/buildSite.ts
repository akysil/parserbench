import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const source = new URL('../site/', import.meta.url);
const output = new URL('../dist/site/', import.meta.url);
const page = readFileSync(new URL('index.html', source), 'utf8');
const stylesheet = readFileSync(new URL('styles.css', source), 'utf8');
const stylesheetImport = "@import url('./styles.css');";
const standalonePage = page.replace(stylesheetImport, () => stylesheet.trimEnd());

if (standalonePage === page) {
    throw new Error('Missing stylesheet import in site/index.html');
}

rmSync(output, { force: true, recursive: true });
cpSync(source, output, { recursive: true });
writeFileSync(new URL('index.html', output), standalonePage);
