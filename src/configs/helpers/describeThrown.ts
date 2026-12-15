export function describeThrown({ thrown }: { thrown: unknown }): string {
    return thrown instanceof Error ? thrown.message : String(thrown);
}
