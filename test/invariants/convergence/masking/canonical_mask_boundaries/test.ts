import type { CoordinateInsertion } from '../../../../.shared/sequence.ts'
import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import {
  insertion,
  acknowledgement,
  insertionFixture,
} from '../../../../.shared/cues.ts'
/** Overlap preserves unacknowledged anchors; compaction preserves their delivered children. */
import {
  makeSequence,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip, Sequence } from '../../../../../src/typescript/class.ts'
/** Enumerates delivery orders without changing the operations or their identities. */
function* permutations<T>(entries: readonly T[]): Generator<T[]> {
  if (!entries.length) {
    yield []
    return
  }
  for (let i = 0; i < entries.length; ++i)
    for (const rest of permutations(entries.filter((_, at) => at !== i)))
      yield [entries[i], ...rest]
}
it.each(
  ['adjacent ranges', 'one endpoint'].flatMap((name) =>
    [false, true].map((reverse) => ({ name, reverse }))
  )
)(
  'orders boundary children for $name in every delivery order (reverse Sessions: $reverse)',
  ({ name, reverse }) => {
    const session = (id: number) => (reverse ? 1000 - id : id)
    const frames =
      name === 'one endpoint' ? ['a', 'b', 'c', 'd'] : ['a', 'b', 'c']
    const updates: CoordinateInsertion<string>[][] =
      name === 'one endpoint'
        ? [
            [[[session(100), 0, 1, session(200), 0, -3 >>> 0]]],
            [[[session(100), 0, 2, session(300), 0, -2 >>> 0]]],
            [[[session(100), 0, 4, session(400), 0, 1], ['Z']]],
            [[[session(200), 0, 3, session(500), 0, 1], ['X']]],
            [[[session(300), 0, 2, session(600), 0, 1], ['Y']]],
          ]
        : [
            [[[session(100), 0, 1, session(200), 0, 4294967295]]],
            [[[session(100), 0, 2, session(300), 0, 4294967295]]],
            [[[session(100), 0, 2, session(400), 0, 1], ['Y']]],
            [[[session(200), 0, 1, session(500), 0, 1], ['X']]],
            [[[session(100), 0, 3, session(600), 0, 1], ['Z']]],
            [[[session(100), 0, 1, session(700), 0, 4294967295]]],
          ]
    for (const order of permutations(updates)) {
      const receiver = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: makeSequence(
          [[1], [2]],
          [[[0, 0, 0, session(100), 0, frames.length], frames]]
        ),
      })
      try {
        const view: Array<string | undefined> = receiver.footage()
        for (const update of order) {
          const result = observe(receiver, () =>
            receiver.apply([receiver.id, ...update.map(insertionFixture)])
          )
          expect(result).toBeDefined()
          for (const [from, to, values] of result.changes)
            view.splice(from, to - from, ...(values ?? []))
          expect(view).toEqual(receiver.footage())
        }
        expect(receiver.footage()).toEqual(
          name === 'one endpoint' ? ['a', 'Z', 'X', 'Y'] : ['a', 'Y', 'X', 'Z']
        )
        const hydrated = new Projection<'list', string>({
          mode: 'list',
          authorID: 3,
          trustedSequence: receiver.sequence(),
        })
        try {
          expect(hydrated.footage()).toEqual(view)
        } finally {
          hydrated.destroy()
        }
      } finally {
        receiver.destroy()
      }
    }
  }
)
it('retains an offline insertion inside repeated tail replacement history', () => {
  const receiver = new Projection<'list', number>({
    mode: 'list',
    authorID: 2,
    trustedSequence: makeSequence(
      [],
      [
        [
          [0, 0, 0, 100, 0, 2],
          [0, 1],
        ],
      ]
    ),
  })
  // Keep the other Author active so its offline dependency cannot disappear through export compaction.
  receiver.apply([receiver.id, acknowledgement([1])])
  const author = new Projection<'list', number>({
    mode: 'list',
    authorID: 1,
    trustedSequence: makeSequence(
      [],
      [
        [
          [0, 0, 0, 100, 0, 2],
          [0, 1],
        ],
      ]
    ),
  })
  for (let index = 0; index < 128; ++index)
    author.apply(
      publish(receiver, () =>
        receiver.replace({ value: [index + 2], start: 1, end: 2 })
      )
    )
  const insertion = publish(author, () =>
    author.insert({ value: [999], at: 1 })
  )
  for (let index = 0; index < 128; ++index)
    author.apply(
      publish(receiver, () =>
        receiver.replace({ value: [index + 130], start: 1, end: 2 })
      )
    )
  receiver.apply(insertion)
  expect(receiver.footage()).toEqual(author.footage())
  expect(receiver.footage()).toEqual([0, 999, 257])
})
it('retains an offline insertion inside a coalesced deleted prefix', () => {
  const seed = (): Sequence<number, 'list'> => {
    const insertions: Array<CoordinateInsertion<number>> = []
    for (let index = 0; index < 64; ++index)
      insertions.push([
        [
          index === 0 ? 0 : 100,
          index === 0 ? 0 : (index - 1) * 2,
          index === 0 ? 0 : 1,
          100,
          index * 2,
          1,
        ],
        [index],
      ])
    return makeSequence([], insertions)
  }
  const author = new Projection<'list', number>({
    mode: 'list',
    authorID: 1,
    trustedSequence: seed(),
  })
  const receiver = new Projection<'list', number>({
    mode: 'list',
    authorID: 2,
    trustedSequence: seed(),
  })
  const removal = publish(receiver, () =>
    receiver.remove({ start: 0, end: 63 })
  )
  receiver.apply(publish(author, () => author.insert({ value: [999], at: 32 })))
  author.apply(removal)
  expect(receiver.footage()).toEqual([999, 63])
  expect(author.footage()).toEqual(receiver.footage())
})
it.each([false, true])(
  'retains a child at the zero anchor of an overlapped mask (reverse: %s)',
  (reverse) => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: makeSequence(
        [],
        [
          [
            [0, 0, 0, 100, 0, 4],
            ['a', 'b', 'c', 'd'],
          ],
        ]
      ),
    })
    // The child names the fully overlapped mask itself, whose zero-effect identity must remain addressable.
    const updates: CoordinateInsertion<string>[] = [
      [[100, 0, 1, 200, 0, 4294967293]],
      [[100, 0, 1, 300, 0, 4294967293]],
      [[300, 0, 0, 400, 0, 1], ['X']],
    ]
    projection.apply([
      projection.id,
      ...(reverse ? updates.reverse() : updates).map((entry) =>
        insertionFixture(entry)
      ),
    ])
    expect(projection.footage()).toEqual(['a', 'X'])
    expect(
      new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: projection.sequence(),
      }).footage()
    ).toEqual(['a', 'X'])
  }
)
it('keeps a gate in another root subtree across a fragmented remote removal', () => {
  const seed = (): Sequence<string, 'list'> =>
    makeSequence(
      [],
      [
        [[0, 0, 0, 300, 0, 1], ['B']],
        [
          [0, 0, 0, 100, 0, 2],
          ['a', 'b'],
        ],
      ]
    )
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: seed(),
  })
  const receiver = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: seed(),
  })
  receiver.apply([receiver.id, [insertion([100, 0, 1, 200, 0, 1]), ['X']]])
  expect(receiver.frame({ at: 0 })).toBe('B')
  receiver.apply(publish(author, () => author.remove({ start: 1, end: 3 })))
  expect(receiver.footage()).toEqual(['B', 'X'])
})
it('omits a retained mask whose entire range is represented by compacted removal', () => {
  const projection = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: makeSequence(
      [
        [1, 200, 3],
        [2, 200, 3],
      ],
      [
        [
          [0, 0, 0, 100, 0, 3],
          ['a', 'b', 'c'],
        ],
        [[100, 0, 0, 200, 0, 4294967293]],
        [[100, 0, 0, 300, 0, 4294967293]],
      ]
    ),
  })
  expect(projection.footage()).toEqual([])
  const snapshot = projection.sequence()
  expect(sequenceInsertions(snapshot)).toEqual([])
  expect(
    new Projection<'list', string>({
      mode: 'list',
      authorID: 3,
      trustedSequence: snapshot,
    }).footage()
  ).toEqual([])
})
it('compacts separate removals that together consume an entire original Footage', () => {
  const projection = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  projection.insert({ value: ['a', 'b', 'c'], at: 0 })
  for (let index = 0; index < 3; ++index)
    projection.remove({ start: 0, end: 1 })
  expect(sequenceInsertions(projection.sequence())).toEqual([])
  expect(projection.footage()).toEqual([])
})
