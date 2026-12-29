import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Ordered exclusive-end Splices must preserve concurrent survivors between fragments of one canonical mask. */
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Change } from '../../../../../src/typescript/class.ts'
/** Leaves receiver-only content inside the author's original removal target. */
const fixture = () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  const receiver = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: emptySequence,
  })
  author.apply([author.id, acknowledgement([2])])
  receiver.apply([receiver.id, acknowledgement([1])])
  receiver.apply(
    structuredClone(
      publish(author, () =>
        author.insert({ value: ['a', 'b', 'c', 'd', 'e', 'f'], at: 0 })
      )
    )
  )
  receiver.insert({ value: ['X', 'Y'], at: 2 })
  receiver.insert({ value: ['Z'], at: 6 })
  return { author, receiver }
}
/** Reproduces consumer state using ordered exclusive-end ranges, without consulting native history. */
const applySplices = (
  view: Array<string | undefined>,
  changes: Change<string, 'list'>
) => {
  for (const [from, to, values] of changes)
    view.splice(from, to - from, ...(values ?? []))
  return view
}
it.each(['apply', 'merge'] as const)(
  '%s reports separate removals around surviving concurrent insertions',
  (method) => {
    const { author, receiver } = fixture()
    // Preserve the consumer's pre-apply view; native values after application cannot validate Splice coordinates alone.
    const view = receiver.footage().slice()
    const removal = publish(author, () => author.remove())
    const result =
      method === 'apply'
        ? observe(receiver, () => receiver.apply(structuredClone(removal)))!
        : observe(receiver, () =>
            receiver.merge(structuredClone(author.sequence()))
          )!
    expect(result.changes).toEqual([
      [0, 2],
      [2, 4],
      [3, 5],
    ])
    expect(receiver.footage()).toEqual(['X', 'Y', 'Z'])
    expect(applySplices(view, result.changes)).toEqual(['X', 'Y', 'Z'])
    expect(
      observe(receiver, () => receiver.apply(structuredClone(removal))).changes
    ).toEqual([])
  }
)
it('reports replacement splices against the view left by preceding removals', () => {
  const { author, receiver } = fixture()
  const view = receiver.footage().slice()
  const result = observe(receiver, () =>
    receiver.apply(
      structuredClone(
        publish(author, () =>
          author.replace({ value: ['R'], start: 1, end: 5 })
        )
      )
    )
  )!
  const expected = ['a', 'R', 'X', 'Y', 'Z', 'f']
  expect(receiver.footage()).toEqual(expected)
  expect(applySplices(view, result.changes)).toEqual(expected)
})
it('omits zero-effect mask fragments after earlier overlapping removals', () => {
  const { author, receiver } = fixture()
  receiver.remove({ start: 1, end: 2 })
  receiver.remove({ start: 3, end: 4 })
  const view = receiver.footage().slice()
  const result = observe(receiver, () =>
    receiver.apply(structuredClone(publish(author, () => author.remove())))
  )!
  expect(receiver.footage()).toEqual(['X', 'Y', 'Z'])
  expect(result.changes.every(([from, to]) => from < to)).toBe(true)
  expect(applySplices(view, result.changes)).toEqual(['X', 'Y', 'Z'])
})
