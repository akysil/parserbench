import { ResultEntry, TrialResult, VerifyReport } from '../../src/models';

import { renderResults } from './renderResults';

let input: Parameters<typeof renderResults>[0];
let trial: TrialResult;
let report: VerifyReport;
let pkg: Pick<ResultEntry, 'packageName' | 'version'>;

describe(renderResults, () => {
    beforeEach(() => {
        pkg = { packageName: 'csv', version: '1.0.0' };
        trial = {
            count: 3,
            entries: [{ ...pkg, m2: 2, mean: 12.345 }],
            key: { codeSha: 'time', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'batchParseTime' },
        };
        report = { entries: [{ ...pkg, passed: true }], key: { ...trial.key, codeSha: 'verify', taskName: 'correctness' } };
        input = { fixture: { bytes: 1_000_000, fixtureSha: trial.key.fixtureSha, rows: 123 }, trialResults: [trial], verifyReports: [report] };
    });

    it('shows the package, mean, verification and test conditions together', () => {
        const html = renderResults(input);
        expect(html).toContain('https://www.npmjs.com/package/csv/v/1.0.0');
        expect(html).toContain('12.35');
        expect(html).toContain('Pass');
        expect(html).toContain(trial.key.runnerName);
        expect(html).toContain(trial.key.fixtureSha);
        expect(html).toContain('123');
        expect(html).toContain('1.0 MB');
        expect(html).toContain('Trials</dt><dd>3');
    });

    it('keeps the timing beside a mismatch for the measured version', () => {
        report.entries = [
            { ...pkg, passed: true, version: '2' },
            { ...pkg, error: 'mismatch', row: 8 },
        ];
        expect(renderResults(input)).toMatch(/12\.35.*mismatch at row 8/s);
    });

    it('escapes exception details and shows independent failures', () => {
        trial.entries = [{ ...pkg, error: 'timeout' }];
        report.entries = [{ ...pkg, detail: '<script>', error: 'throws' }];
        expect(renderResults(input)).toMatch(/timeout.*throws: &lt;script&gt;/s);
    });

    it.each([{ fixtureSha: 'other' }, { runnerName: 'Chromium 2' }, { taskName: 'other' }])('ignores verification for %o', (change) => {
        report.key = { ...report.key, ...change };
        expect(renderResults(input)).toContain('Not verified');
    });

    it('shows each batch workload with only its own fixture details', () => {
        input.trialResults.push({ ...trial, key: { ...trial.key, fixtureSha: 'other', runnerName: 'Chromium 2' } });
        const html = renderResults(input);
        expect(html).toMatch(/Chromium 1.*Pass.*Chromium 2.*Not verified/s);
        expect(html.match(/Data rows/g)).toHaveLength(1);
    });

    it('rejects results with no batch timings', () => {
        input.trialResults = [];
        expect(() => renderResults(input)).toThrow();
    });
});
