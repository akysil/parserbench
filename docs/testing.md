# Testing

- Write one test for each way callers use the code.
- Assert what callers rely on, never values copied from the output.
- Test the unit's own logic. Mock the dependencies it calls, and assert how it calls them and what it does with the result.
- No blank lines inside `it` bodies.
