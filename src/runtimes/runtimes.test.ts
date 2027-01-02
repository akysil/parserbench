import { launchChromium } from './launchChromium';
import { runtimes } from './runtimes';

describe('runtimes', () => {
    it('lists each runtime', () => {
        expect(runtimes).toEqual([launchChromium]);
    });
});
