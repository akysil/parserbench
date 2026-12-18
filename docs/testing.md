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
        expect(unit(input)).toBe(result);
    });
});
```

- Mock modules with a `vi.mock` factory that reads module-level variables.
- Declare all test variables with `let` below the mocks. Initialize them in `beforeEach`. This takes precedence over the [hoisting convention](conventions.md#hoisting).
- Name the `describe` block after the unit: `describe(unit, …)`, so it follows renames.
