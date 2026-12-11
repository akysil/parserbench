// eslint-disable-next-line no-console
console.error = (...args: unknown[]): never => {
    throw new Error(args.map(String).join(' '));
};
