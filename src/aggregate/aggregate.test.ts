import { aggregate } from './aggregate';
import { Entry, Result, Run } from './models';

vi.mock('./helpers', () => ({
    join: (): Entry => joined,
    resultSchema: (): { safeParse: () => typeof parsed } => ({ safeParse: (): typeof parsed => parsed }),
}));

let joined: Entry;
let parsed: { data: Result; success: true } | { success: false };
let run: Run;

describe(aggregate, () => {
    beforeEach(() => {
        joined = { batchParseTime: 20, name: 'a', version: '1.0.0' };
        run = { codeSha: 'code', entries: [{ batchParseTime: 30, name: 'a', version: '1.0.0' }], envSha: 'env', fixtureSha: 'fixture' };
        parsed = { data: { ...run, count: 2 }, success: true };
    });

    it('joins each entry of a matching result and counts the run', () => {
        expect(aggregate(undefined, run)).toEqual({ ...run, count: 3, entries: [joined] });
    });

    describe('when the previous result does not match', () => {
        beforeEach(() => {
            parsed = { success: false };
        });

        it('starts over', () => {
            expect(aggregate(undefined, run)).toEqual({ ...run, count: 1 });
        });
    });
});
