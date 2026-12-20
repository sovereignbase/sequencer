/** Reverse and duplicate delivery retains complete causal subtrees through local edits and snapshot hydration. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('Reverse and duplicate delivery retains complete causal subtrees through local edits and snapshot hydration.', () => {
  const { observations, violations } = runHistory(histories[6])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
