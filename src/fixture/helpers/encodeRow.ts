// Hand-written: library encoders are contestants or ship with one.
export function encodeRow({ quote = false, row }: { quote?: boolean; row: readonly string[] }): string {
    return row.map((value) => encodeField({ quote, value })).join(',') + '\r\n';
}

function encodeField({ quote, value }: { quote: boolean; value: string }): string {
    return quote || /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}
