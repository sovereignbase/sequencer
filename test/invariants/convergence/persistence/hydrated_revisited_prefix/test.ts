/** Hydration indexes the completed Structural Order when later masks revisit a previously visible prefix. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('Hydration indexes the completed Structural Order when later masks revisit a previously visible prefix.', () => {
  const { observations, violations } = runHistory(histories[5])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
