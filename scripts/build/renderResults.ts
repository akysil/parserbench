import { escape, find } from 'lodash-es';

import { CONSTANTS } from '../../src/CONSTANTS';
import { Results, VerifyOutcome } from '../../src/models';

import { LABELS } from './LABELS';

const { BATCH_PARSE_TIME, CORRECTNESS } = CONSTANTS;
const { MISSING_RESULTS, NOT_VERIFIED, PASS, ROW } = LABELS;
const number = new Intl.NumberFormat('en-US');

function outcome({ result }: { result?: VerifyOutcome }): string {
    if (!result) return NOT_VERIFIED;
    if ('passed' in result) return PASS;
    const { error } = result;
    if (error === 'mismatch') return `${error} ${ROW} ${number.format(result.row)}`;
    if (error === 'throws') return `${error}: ${escape(result.detail)}`;
    return error;
}

type Input = Results & { fixture: { bytes: number; fixtureSha: string; rows: number } };

export function renderResults({ fixture: { bytes, fixtureSha: current, rows: dataRows }, trialResults, verifyReports }: Input): string {
    const trials = trialResults.filter(({ entries, key: { taskName } }) => taskName === BATCH_PARSE_TIME && entries.length);
    if (!trials.length) throw new Error(MISSING_RESULTS);
    const size = `<div><dt>Data rows</dt><dd>${number.format(dataRows)}</dd></div>
        <div><dt>Input</dt><dd>${(bytes / 1e6).toFixed(1)} MB</dd></div>`;
    return trials
        .map(({ count, entries, key: { fixtureSha, runnerName } }) => {
            const runtime = escape(runnerName);
            const report = find(verifyReports, { key: { fixtureSha, runnerName, taskName: CORRECTNESS } });
            const rows = entries.map((entry) => {
                const { packageName, version } = entry;
                const name = escape(packageName);
                const release = escape(version);
                const verification = find(report?.entries, { packageName, version });
                const time = 'mean' in entry ? entry.mean.toFixed(2) : outcome({ result: entry });
                return `<tr>
                    <th scope="row"><a href="https://www.npmjs.com/package/${name}/v/${release}">${name}</a> <span>${release}</span></th>
                    <td class="time">${time}</td>
                    <td>${outcome({ result: verification })}</td>
                </tr>`;
            });
            return `<div class="comparison">
                <dl class="workload">
                    <div><dt>Runtime</dt><dd>${runtime}</dd></div>
                    <div><dt>Fixture</dt><dd>${escape(fixtureSha)}</dd></div>
                    ${fixtureSha === current ? size : ''}
                    <div><dt>Trials</dt><dd>${number.format(count)}</dd></div>
                </dl>
                <div class="table-scroll" role="region" aria-label="Library comparison" tabindex="0">
                    <table aria-label="CSV parsers in ${runtime}">
                        <thead><tr>
                            <th scope="col">Library</th>
                            <th scope="col">Batch parse time <span>ms</span></th>
                            <th scope="col">Correctness</th>
                        </tr></thead>
                        <tbody>${rows.join('')}</tbody>
                    </table>
                </div>
            </div>`;
        })
        .join('');
}
