import { defineBatchParseTime } from './defineBatchParseTime';
import { metrics } from './metrics';

describe('metrics', () => {
    it('lists each metric', () => {
        expect(metrics).toEqual([defineBatchParseTime]);
    });
});
