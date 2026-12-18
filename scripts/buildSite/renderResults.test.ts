import { VerifyEntry, VerifyReport } from '../../src/models';

import { renderResults } from './renderResults';

const pkg = { packageName: 'csv', version: '1.0.0' };
const key = { codeSha: 'time', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'batchParseTime' };
const fixture = { bytes: 1_000_000, fixtureSha: key.fixtureSha, rows: 123 };
const trial = { count: 3, entries: [{ ...pkg, m2: 2, mean: 12.345 }], key };
const report: VerifyReport = { entries: [{ ...pkg, passed: true }], key: { ...key, codeSha: 'verify', taskName: 'correctness' } };
const input = { fixture, trialResults: [trial], verifyReports: [report] };

describe(renderResults, () => {
    it('shows the package, mean, verification and test conditions together', () => {
        const html = renderResults(input);
        expect(html).toContain('https://www.npmjs.com/package/csv/v/1.0.0');
        expect(html).toContain('12.35');
        expect(html).toContain('Pass');
        expect(html).toContain(key.runnerName);
        expect(html).toContain(key.fixtureSha);
        expect(html).toContain('123');
        expect(html).toContain('1.0 MB');
        expect(html).toContain('Trials</dt><dd>3');
    });

    it('keeps the timing beside a mismatch for the measured version', () => {
        const entries: VerifyEntry[] = [
            { ...pkg, passed: true, version: '2' },
            { ...pkg, error: 'mismatch', row: 8 },
        ];
        expect(renderResults({ ...input, verifyReports: [{ ...report, entries }] })).toMatch(/12\.35.*mismatch at row 8/s);
    });

    it('escapes exception details and shows independent failures', () => {
        const html = renderResults({
            fixture,
            trialResults: [{ ...trial, entries: [{ ...pkg, error: 'timeout' }] }],
            verifyReports: [{ ...report, entries: [{ ...pkg, detail: '<script>', error: 'throws' }] }],
        });
        expect(html).toMatch(/timeout.*throws: &lt;script&gt;/s);
    });

    it.each([{ fixtureSha: 'other' }, { runnerName: 'Chromium 2' }, { taskName: 'other' }])('ignores verification for %o', (change) => {
        const other = { ...report, key: { ...report.key, ...change } };
        expect(renderResults({ ...input, verifyReports: [other] })).toContain('Not verified');
    });

    it('shows each batch workload with only its own fixture details', () => {
        const other = { ...trial, key: { ...key, fixtureSha: 'other', runnerName: 'Chromium 2' } };
        const html = renderResults({ ...input, trialResults: [trial, other] });
        expect(html).toMatch(/Chromium 1.*Pass.*Chromium 2.*Not verified/s);
        expect(html.match(/Data rows/g)).toHaveLength(1);
    });

    it('rejects results with no batch timings', () => {
        expect(() => renderResults({ ...input, trialResults: [] })).toThrow();
    });
});
