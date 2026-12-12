import type { Config } from '../../configs/Config';

const version = '1.0.0';

export const configs = [
    {
        connector: (csv): string[][] =>
            csv
                .split('\r\n')
                .slice(0, -1)
                .map((line) => line.split(',')),
        name: 'passes',
        version,
    },
    {
        connector: (): never => {
            throw new Error('bad CSV');
        },
        name: 'throws',
        version,
    },
    { connector: (): string[][] => [['wrong']], name: 'wrong', version },
    {
        connector: (): never => {
            for (;;) {
                // Hangs.
            }
        },
        name: 'hangs',
        version,
    },
] as const satisfies readonly Config[];
