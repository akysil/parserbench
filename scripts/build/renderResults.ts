import { escape, find, isEmpty, map, sortBy } from 'lodash-es';

import { CONSTANTS } from '../../src/CONSTANTS';
import { Fixture } from '../../src/generateFixture';
import { ResultEntry, Results, VerifyOutcome } from '../../src/models';

import { CONSTANTS as BUILD_CONSTANTS } from './CONSTANTS';
import { LABELS } from './LABELS';

const { BATCH_PARSE_TIME: timingTask, CORRECTNESS: verificationTask } = CONSTANTS;
const { CODE_ICON } = BUILD_CONSTANTS;
const {
    BATCH_PARSE_TIME,
    CLOSE,
    CORRECTNESS,
    CSV_PARSERS_IN,
    DATA_ROWS,
    FIXTURE,
    INPUT,
    LIBRARY,
    LIBRARY_COMPARISON,
    MB,
    MISSING_RESULTS,
    MS,
    NOT_RECORDED,
    NOT_VERIFIED,
    OPTIONS,
    PASS,
    ROW,
    RUNTIME,
    SHOW,
    TRIALS,
} = LABELS;
const number = new Intl.NumberFormat('en-US');

function formatOutcome({ result }: { result?: VerifyOutcome }): string {
    if (!result) return NOT_VERIFIED;
    if ('passed' in result) return PASS;
    const { error } = result;
    if (error === 'mismatch') return `${error} ${ROW} ${number.format(result.row)}`;
    if (error === 'throws') return `${error}: ${escape(result.detail)}`;
    return error;
}

function renderOptions({ id, options, packageName }: Pick<ResultEntry, 'options' | 'packageName'> & { id: string }): string {
    if (!options) return NOT_RECORDED;
    const title = `${escape(packageName)} ${OPTIONS.toLowerCase()}`;
    const code = isEmpty(options) ? '{}' : `{\n${map(options, (value, name) => `    ${name}: ${value},\n`).join('')}}`;
    return `<button class="icon-button" type="button" aria-label="${SHOW} ${title}" command="show-modal" commandfor="${id}">${CODE_ICON}</button>
        <dialog id="${id}" aria-labelledby="${id}-title" closedby="any">
            <h2 id="${id}-title">${title}</h2>
            <pre><code>${escape(code)}</code></pre>
            <button type="button" command="close" commandfor="${id}">${CLOSE}</button>
        </dialog>`;
}

type Input = Results & { fixture: Pick<Fixture, 'fixtureSha' | 'rowCount'> & { bytes: number } };

export function renderResults({ fixture: { bytes, fixtureSha: current, rowCount }, trialResults, verifyReports }: Input): string {
    const trials = trialResults.filter(({ entries, key: { taskName } }) => taskName === timingTask && entries.length);
    if (!trials.length) throw new Error(MISSING_RESULTS);
    const size = `<div><dt>${DATA_ROWS}</dt><dd>${number.format(rowCount)}</dd></div>
        <div><dt>${INPUT}</dt><dd>${(bytes / 1e6).toFixed(1)} ${MB}</dd></div>`;
    return trials
        .map(({ count, entries, key: { fixtureSha, runnerName } }, trialIndex) => {
            const runtime = escape(runnerName);
            const report = find(verifyReports, { key: { fixtureSha, runnerName, taskName: verificationTask } });
            const rows = sortBy(entries, 'mean').map((entry, entryIndex) => {
                const { options, packageName, version } = entry;
                const name = escape(packageName);
                const release = escape(version);
                const verification = find(report?.entries, { packageName, version });
                const time = 'mean' in entry ? `<td class="time">${entry.mean.toFixed(2)}</td>` : `<td>${formatOutcome({ result: entry })}</td>`;
                return `<tr>
                    <th scope="row"><a href="https://www.npmjs.com/package/${name}/v/${release}">${name}</a> <span>${release}</span></th>
                    ${time}
                    <td>${formatOutcome({ result: verification })}</td>
                    <td>${renderOptions({ id: `options-${trialIndex}-${entryIndex}`, options, packageName })}</td>
                </tr>`;
            });
            return `<div class="comparison">
                <dl class="workload">
                    <div><dt>${RUNTIME}</dt><dd>${runtime}</dd></div>
                    <div><dt>${FIXTURE}</dt><dd>${escape(fixtureSha)}</dd></div>
                    ${fixtureSha === current ? size : ''}
                    <div><dt>${TRIALS}</dt><dd>${number.format(count)}</dd></div>
                </dl>
                <div class="table-scroll" role="region" aria-label="${LIBRARY_COMPARISON}" tabindex="0">
                    <table aria-label="${CSV_PARSERS_IN} ${runtime}">
                        <thead><tr>
                            <th scope="col">${LIBRARY}</th>
                            <th scope="col">${BATCH_PARSE_TIME} <span>${MS}</span></th>
                            <th scope="col">${CORRECTNESS}</th>
                            <th scope="col">${OPTIONS}</th>
                        </tr></thead>
                        <tbody>${rows.join('')}</tbody>
                    </table>
                </div>
            </div>`;
        })
        .join('');
}
