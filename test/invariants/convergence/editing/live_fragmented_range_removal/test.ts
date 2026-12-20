/** A valid local removal remains addressable after alternating live replacements, mask fragmentation and restarts. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('A valid local removal remains addressable after alternating live replacements, mask fragmentation and restarts.', () => {
  const { observations, violations } = runHistory(histories[7])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
