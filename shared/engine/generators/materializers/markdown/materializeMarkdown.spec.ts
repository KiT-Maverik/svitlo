import test from 'node:test';

/**
 * Regression scaffold for declarative ContentBlock materialization.
 *
 * Context: Lesson #952 Stage 6.1 failed on Markdown Config with
 * "unsupported authored fields" after the Code Config repair in #958.
 * Course #806 exercised the same concrete materializers through an
 * isolated dependency worker's JSON serialization, which re-created
 * ordinary object prototypes and masked the equality problem.
 *
 * Replace all test.todo entries with executable positive/negative checks.
 * The PR description is the implementation and acceptance checklist.
 */
test.todo('materialize schema-valid Markdown from the real declarative Lesson Reader with null-prototype data');
test.todo('reject unknown nested Markdown Config fields with the exact property path');
test.todo('preserve reviewed Markdown bytes and source locale across Lesson, Course-owned Section and Assessment pathways');
