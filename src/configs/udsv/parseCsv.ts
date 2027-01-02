import { inferSchema, initParser } from 'udsv';

import { options } from './options';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    const schema = inferSchema(csv, options);
    return initParser(schema).stringArrs<string[]>(csv);
}
