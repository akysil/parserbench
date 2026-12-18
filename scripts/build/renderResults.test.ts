import { ResultEntry, TrialResult, VerifyReport } from '../../src/models';

import { LABELS } from './LABELS';
import { renderResults } from './renderResults';

const { DATA_ROWS, FIXTURE, INPUT, MB, MISSING_RESULTS, NOT_VERIFIED, PASS, RUNTIME, TRIALS } = LABELS;

let input: Parameters<typeof renderResults>[0];
let trial: TrialResult;
let report: VerifyReport;
let pkg: Pick<ResultEntry, 'packageName' | 'version'>;

function textContent({ html }: { html: string }): string {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

describe(renderResults, () => {
    beforeEach(() => {
        pkg = { packageName: 'csv', version: '1.0.0' };
        trial = {
            count: 3,
            entries: [{ ...pkg, m2: 2, mean: 12.345 }],
            key: { codeSha: 'time', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'batchParseTime' },
        };
        report = { entries: [{ ...pkg, passed: true }], key: { ...trial.key, codeSha: 'verify', taskName: 'correctness' } };
        input = { fixture: { bytes: 1_000_000, fixtureSha: trial.key.fixtureSha, rowCount: 123 }, trialResults: [trial], verifyReports: [report] };
    });

    it('shows the package, mean, verification and test conditions together', () => {
        const html = renderResults(input);
        const text = textContent({ html });
        expect(text).toContain(`${RUNTIME} ${trial.key.runnerName}`);
        expect(text).toContain(`${FIXTURE} ${trial.key.fixtureSha}`);
        expect(text).toContain(`${DATA_ROWS} 123`);
        expect(text).toContain(`${INPUT} 1.0 ${MB}`);
        expect(text).toContain(`${TRIALS} ${trial.count}`);
        expect(text).toContain(`csv 1.0.0 12.35 ${PASS}`);
        expect(html).toContain('href="https://www.npmjs.com/package/csv/v/1.0.0"');
        expect(html).toContain('class="time"');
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
        const html = renderResults(input);
        expect(html).not.toContain('class="time"');
        expect(html).toMatch(/timeout.*throws: &lt;script&gt;/s);
    });

    it.each([{ fixtureSha: 'other' }, { runnerName: 'Chromium 2' }, { taskName: 'other' }])('ignores verification for %o', (change) => {
        report.key = { ...report.key, ...change };
        expect(renderResults(input)).toContain(NOT_VERIFIED);
    });

    it('shows each batch workload with only its own fixture details', () => {
        input.trialResults.push({ ...trial, key: { ...trial.key, fixtureSha: 'other', runnerName: 'Chromium 2' } });
        const html = renderResults(input);
        const [current, other] = textContent({ html }).split(`${RUNTIME} Chromium 2`);
        expect(current).toContain(PASS);
        expect(current).toContain(DATA_ROWS);
        expect(current).toContain(INPUT);
        expect(other).toContain(NOT_VERIFIED);
        expect(other).not.toContain(DATA_ROWS);
        expect(other).not.toContain(INPUT);
    });

    it('rejects results for a different metric', () => {
        trial.key.taskName = 'other';
        expect(() => renderResults(input)).toThrow(MISSING_RESULTS);
    });
});
