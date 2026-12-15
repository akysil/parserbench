import { chromium } from './chromium';
import { runtimes } from './runtimes';

describe('runtimes', () => {
    it('lists each runtime', () => {
        expect(runtimes).toEqual([chromium]);
    });
});
