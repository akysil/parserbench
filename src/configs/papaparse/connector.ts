import { parse } from 'papaparse';

export function connector(csv: string): string[][] {
    const { data, errors } = parse<string[]>(csv, { delimiter: ',' });
    const [error] = errors;
    if (error) {
        throw new Error(error.message);
    }

    const lastRow = data.at(-1);
    if (/[\r\n]$/.test(csv) && lastRow?.length === 1 && lastRow[0] === '') {
        data.pop();
    }
    return data;
}
