import { cpSync, rmSync } from 'node:fs';

const source = new URL('../site/', import.meta.url);
const output = new URL('../dist/site/', import.meta.url);

rmSync(output, { force: true, recursive: true });
cpSync(source, output, { recursive: true });
