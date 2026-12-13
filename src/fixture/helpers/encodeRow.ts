// Hand-written: library encoders are contestants or ship with one.
export function encodeRow(row: readonly string[], quote = false): string {
    return row.map((value) => encodeField(value, quote)).join(',') + '\r\n';
}

function encodeField(value: string, quote: boolean): string {
    return quote || /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}
