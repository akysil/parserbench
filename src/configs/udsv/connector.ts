import { inferSchema, initParser } from 'udsv';

import { options } from './options';

export function connector({ csv }: { csv: string }): string[][] {
    const schema = inferSchema(csv, options);
    return initParser(schema).stringArrs<string[]>(csv);
}
