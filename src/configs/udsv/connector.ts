import { inferSchema, initParser } from 'udsv';

import { CONFIG } from './CONFIG';

const { OPTIONS } = CONFIG;

export function connector({ csv }: { csv: string }): string[][] {
    const schema = inferSchema(csv, OPTIONS);
    return initParser(schema).stringArrs<string[]>(csv);
}
