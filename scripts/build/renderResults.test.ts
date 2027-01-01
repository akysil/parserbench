import { ResultEntry, TrialResult, VerifyReport } from '../../src/models';

import { LABELS } from './LABELS';
import { renderResults } from './renderResults';

const { CORRECTNESS, DATA_ROWS, FIXTURE, INPUT, MB, MISSING_RESULTS, NOT_RECORDED, NOT_VERIFIED, OPTIONS, PASS, RUNTIME, TRIALS } = LABELS;

let input: Parameters<typeof renderResults>[0];
let trial: TrialResult;
let report: VerifyReport;
let pkg: Pick<ResultEntry, 'options' | 'packageName' | 'version'>;

function textContent({ html }: { html: string }): string {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

describe(renderResults, () => {
    beforeEach(() => {
        pkg = { options: { skipEmptyLines: 'true' }, packageName: 'csv', version: '1.0.0' };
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
        expect(text).toContain(`${CORRECTNESS} ${OPTIONS} csv 1.0.0 12.35 ${PASS} `);
        expect(html).toContain('href="https://www.npmjs.com/package/csv/v/1.0.0"');
        expect(html).toContain('class="time"');
    });

    it.each([
        ['options', { header: '() => []', skipEmptyLines: 'true' }, '{\n    header: () =&gt; [],\n    skipEmptyLines: true,\n}'],
        ['defaults', {}, '{}'],
    ])('opens a modal with the code of %s', (_, options, code) => {
        trial.entries = [{ ...pkg, m2: 2, mean: 12.345, options }];
        const html = renderResults(input);
        const [, target] = /command="show-modal" commandfor="([^"]+)"/.exec(html)!;
        expect(html).toContain(`<dialog id="${target}"`);
        expect(html).toContain(`<pre><code>${code}</code></pre>`);
    });

    it('gives each row its own modal', () => {
        trial.entries.push(trial.entries[0]);
        input.trialResults.push(trial);
        const ids = Array.from(renderResults(input).matchAll(/<dialog id="([^"]+)"/g), ([, id]) => id);
        expect(new Set(ids).size).toBe(4);
    });

    it('marks results without recorded options', () => {
        delete pkg.options;
        trial.entries = [{ ...pkg, m2: 2, mean: 12.345 }];
        const html = renderResults(input);
        expect(html).toContain(NOT_RECORDED);
        expect(html).not.toContain('<dialog');
    });

    it('sorts by parse time, with timing errors last', () => {
        trial.entries = [
            { ...pkg, error: 'timeout', packageName: 'failed' },
            { ...pkg, m2: 0, mean: 20, packageName: 'slow' },
            { ...pkg, m2: 0, mean: 3, packageName: 'fast' },
        ];
        const names = Array.from(renderResults(input).matchAll(/<th scope="row"><a[^>]*>([^<]+)/g), ([, name]) => name);
        expect(names).toEqual(['fast', 'slow', 'failed']);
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
