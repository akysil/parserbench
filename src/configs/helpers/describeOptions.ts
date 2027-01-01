import { isFunction, mapValues } from 'lodash-es';

export function describeOptions({ options }: { options: Record<string, unknown> }): Record<string, string> {
    return mapValues(options, (value) => (isFunction(value) ? String(value) : JSON.stringify(value)));
}
