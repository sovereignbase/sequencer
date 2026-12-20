export type TestBuild = 'production' | 'sanitizers'

/** Sanitized observations never replace production coverage or package measurements. */
export const testBuild: TestBuild =
  process.env.SEQUENCER_TEST_BUILD === 'sanitizers'
    ? 'sanitizers'
    : 'production'
export const reportDirectory =
  testBuild === 'sanitizers' ? 'docs/tests/sanitizers' : 'docs/tests'
