# Retired nonmaterializing Lesson Stage 1/2 diagnostic

The read-only script `check-lesson-draft.mjs` and its tests are retained as a historical diagnostic, **not** as part of FastGate or any TypeScript CI job. The former `fast-gate.yml` input `lesson_draft` was removed during the three-level TypeScript workflow migration. Do not use this archived diagnostic as an approval or materialization gate.

Current CI scopes:

- Draft: `TypeScript / targeted` semantic check of changed source files.
- Ready: `TypeScript / workspace` check of affected packages.
- Production Quality: reusable `TypeScript / full`.

None of these typechecks invokes the trusted editorial AST Reader or Zod. Separately authorized Lesson Stage 6.1 materialization reads the pinned inert `draft.ts`, validates the final Stage 2 Zod schema and applies the trusted create-only Git transaction. Earlier stages remain editorial responsibilities. The historical script is not a substitute for final trusted validation.
