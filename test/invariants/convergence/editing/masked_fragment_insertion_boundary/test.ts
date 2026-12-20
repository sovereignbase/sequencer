/** A replacement at a surviving fragment boundary stays at the requested visible position on both live peers. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('A replacement at a surviving fragment boundary stays at the requested visible position on both live peers.', () => {
  const { observations, violations } = runHistory(histories[0])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
