import type { Config } from '../../configs/Config';

export const configs = [
    {
        connector: (): never => {
            const chunks: number[][] = [];
            for (;;) {
                chunks.push(new Array<number>(1e6).fill(1.5));
            }
        },
        name: 'crashes',
        version: '1.0.0',
    },
] as const satisfies readonly Config[];
