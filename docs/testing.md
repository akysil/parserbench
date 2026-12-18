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

let input: Input;
let result: Result;

describe(unit, () => {
    beforeEach(() => {
        input = freshInput();
        result = freshResult();
    });

    it('returns the result', () => {
        const actual = unit(input);
        expect(actual).toBe(result);
    });
});
```

- Mock modules with a `vi.mock` factory that reads module-level variables.
- Declare test inputs, fixtures and mock state with `let` below the mocks. Initialize them in `beforeEach`. Keep intermediate results local to `it`. This takes precedence over the [hoisting convention](conventions.md#hoisting).
- Name the `describe` block after the unit: `describe(unit, …)`, so it follows renames.
