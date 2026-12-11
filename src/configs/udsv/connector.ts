import { inferSchema, initParser } from 'udsv';

export function connector(csv: string): string[][] {
    const schema = inferSchema(csv, { header: () => [] });
    return initParser(schema).stringArrs<string[]>(csv);
}
