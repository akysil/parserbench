import csvtojson from 'csvtojson';

import { options } from './options';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return csvtojson(options).fromString(csv);
}
