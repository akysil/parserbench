import { LABELS } from '../LABELS';

const { THROWS } = LABELS;

export function describeThrown({ thrown }: { thrown: unknown }): string {
    return `${THROWS} ${thrown instanceof Error ? thrown.message : String(thrown)}`;
}
