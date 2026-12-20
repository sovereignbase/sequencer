/** A child anchored to the authored end of an overlapping mask remains replayable when only part of that mask consumes Frames. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('A child anchored to the authored end of an overlapping mask remains replayable when only part of that mask consumes Frames.', () => {
  const { observations, violations } = runHistory(histories[3])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
