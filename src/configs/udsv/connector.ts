import { constant } from 'lodash-es';
import { inferSchema, initParser } from 'udsv';

export function connector({ csv }: { csv: string }): string[][] {
    const schema = inferSchema(csv, { header: constant([]) });
    return initParser(schema).stringArrs<string[]>(csv);
}
