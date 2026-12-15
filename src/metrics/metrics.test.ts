import { batchParseTime } from './batchParseTime';
import { metrics } from './metrics';

describe('metrics', () => {
    it('lists each metric', () => {
        expect(metrics).toEqual([batchParseTime]);
    });
});
