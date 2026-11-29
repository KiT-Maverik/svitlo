import test from 'node:test';

// Regression coverage to implement in this scoped materializer repair.
// Source: Lesson PR #952 Stage 6.1 failed at typed-analyze, Actions
// https://github.com/KiT-Maverik/svitlo/actions/runs/46280498922
// Existing error: Cannot materialize type-valid Code Config: unsupported authored fields.
test.todo('materialize valid Stage 2 Code Config with source title and inline TypeScript');
test.todo('identify and reject actually unsupported Code Config fields without discarding authored data');
