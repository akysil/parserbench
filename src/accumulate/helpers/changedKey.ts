import { findKey, isEqual, map } from 'lodash-es';

import { TrialReport } from '../../trial';

function basis({ codeSha, entries, fixtureSha }: TrialReport): Record<string, unknown> {
    return { codeSha, fixtureSha, packageNames: map(entries, 'packageName') };
}

export function changedKey({ current, previous }: { current: TrialReport; previous: TrialReport }): string | undefined {
    const currentBasis = basis(current);
    return findKey(basis(previous), (value, key) => !isEqual(value, currentBasis[key]));
}
