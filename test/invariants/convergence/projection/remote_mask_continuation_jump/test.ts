/** Every fragment of a remote removal repairs its own traversal span, including across concurrent surviving content. */
import { expect, it } from 'vitest'
import { runHistory } from '../../../../.helpers/history.ts'
import { histories } from '../../../../.helpers/histories.ts'
it('Every fragment of a remote removal repairs its own traversal span, including across concurrent surviving content.', () => {
  const { observations, violations } = runHistory(histories[2])
  expect(violations).toEqual([])
  for (const { context, actual, expected } of observations)
    expect(actual, context).toEqual(expected)
})
