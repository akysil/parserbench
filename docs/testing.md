# Testing

- Write one test for each way callers use the code.
- Assert what callers rely on, never values copied from the output.
- Test the unit's own logic; mock its dependencies.
- No blank lines inside `it` bodies.

## Shape

```ts
import { unit } from './unit';

vi.mock('dependency', () => ({
    call: (): Result => result,
}));

let result: Result;

describe(unit, () => {
    beforeEach(() => {
        result = fresh();
    });

    it('returns the result', () => {
        expect(unit(input)).toBe(result);
    });
});
```

- Mock modules with a `vi.mock` factory that reads module-level variables.
- Declare those variables with `let` below the mocks; assign them in `beforeEach`.
- Name the `describe` block after the unit: `describe(unit, …)`, so it follows renames.
