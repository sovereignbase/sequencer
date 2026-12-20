/** Bounded and indexed reads agree with bulk values after live replacements and restarts. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('Bounded and indexed reads agree with bulk values after live replacements and restarts.', () => {
  const { observations, violations } = runHistory(histories[4])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
