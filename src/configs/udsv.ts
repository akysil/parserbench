import { inferSchema, initParser } from 'udsv';
import metadata from 'udsv/package.json' with { type: 'json' };

export const udsv = {
    connector: (csv: string): string[][] => {
        if (csv.length === 0) {
            return [];
        }

        // Schema inference requires a line ending, even for single-row input.
        const sample = /[\r\n]/.test(csv) ? csv : `${csv}\n`;
        const schema = inferSchema(sample, { col: ',', header: () => [] });
        return initParser(schema).stringArrs<string[]>(csv);
    },
    name: metadata.name,
    version: metadata.version,
};
