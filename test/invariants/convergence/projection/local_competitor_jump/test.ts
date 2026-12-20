/** Local insertion after a competing subtree updates the enclosing jump before indexed reads. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('Local insertion after a competing subtree updates the enclosing jump before indexed reads.', () => {
  const { observations, violations } = runHistory(histories[1])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
