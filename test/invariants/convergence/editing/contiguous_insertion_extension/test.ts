import type { CoordinateInsertion } from '../../../../.shared/sequence.ts'
import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import {
  insertion,
  acknowledgement,
  gossipInsertions,
  insertionFixture,
} from '../../../../.shared/cues.ts'
/** Same-Session suffix Gossip must replay under one canonical root without losing snapshot or consumer isolation. */
import {
  makeSequence,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
const root: CoordinateInsertion<string> = [
  [0, 0, 0, 100, 0, 2],
  ['a', 'b'],
]
/** Continues the parent's time at its endpoint: no additional zero boundary is reserved. */
const first: CoordinateInsertion<string> = [
  [100, 0, 2, 100, 2, 2],
  ['c', 'd'],
]
/** Depends on the first suffix's extent even though it names the original canonical root. */
const second: CoordinateInsertion<string> = [
  [100, 0, 4, 100, 4, 2],
  ['e', 'f'],
]
describe('contiguous insertion extensions', () => {
  it.each(['ordered', 'reverse'] as const)(
    'retains a mask-end child before a suffix with %s delivery',
    (delivery) => {
      const base = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      base.insert({ value: ['a', 'b'], at: 0 })
      const snapshot = base.sequence()
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: snapshot,
      })
      const receiver = new Projection<'list', string>({
        mode: 'list',
        authorID: 3,
        trustedSequence: snapshot,
      })
      try {
        for (const peer of [author, receiver])
          peer.apply([
            peer.id,
            acknowledgement([1]),
            acknowledgement([2]),
            acknowledgement([3]),
          ])
        const updates = [
          publish(author, () =>
            author.insert({ value: ['x', 'y', 'z'], at: 2 })
          ),
          publish(author, () => author.insert({ value: ['u', 'v'], at: 5 })),
          publish(author, () => author.remove({ start: 2, end: 4 })),
          publish(author, () =>
            author.replace({ value: ['X'], start: 2, end: 3 })
          ),
        ]
        const expected = ['a', 'b', 'X', 'u', 'v']
        expect(author.footage()).toEqual(expected)
        const view: Array<string | undefined> = receiver.footage()
        for (const update of delivery === 'reverse'
          ? updates.reverse()
          : updates) {
          const result = observe(receiver, () =>
            receiver.apply(structuredClone(update))
          )
          expect(result).toBeDefined()
          for (const [from, to, values] of result.changes)
            view.splice(from, to - from, ...(values ?? []))
          expect(view).toEqual(receiver.footage())
        }
        expect(view).toEqual(expected)
        const hydrated = new Projection<'list', string>({
          mode: 'list',
          authorID: 4,
          trustedSequence: receiver.sequence(),
        })
        try {
          expect(hydrated.footage()).toEqual(expected)
        } finally {
          hydrated.destroy()
        }
      } finally {
        receiver.destroy()
        author.destroy()
        base.destroy()
      }
    }
  )
  it('preserves missing content slots before appending an extension', () => {
    const p = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    p.apply([p.id, [insertion([0, 0, 0, 100, 0, 2]), ['a']]])
    p.apply([p.id, [insertion([100, 0, 2, 100, 2, 1]), ['b']]])
    expect(p.footage()).toEqual(['a', undefined, 'b'])
    expect(
      new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: p.sequence(),
      }).footage()
    ).toEqual(p.footage())
  })
  it.each([false, true])(
    'replays an extension after concurrent remote fragmentation with compaction %s',
    (compact) => {
      const source = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const target = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      for (const p of [source, target])
        p.apply([
          p.id,
          acknowledgement([1]),
          acknowledgement([2]),
          ...(compact ? [] : [acknowledgement([3])]),
        ])
      target.apply(
        structuredClone(
          publish(source, () =>
            source.insert({ value: ['a', 'b', 'c'], at: 0 })
          )
        )
      )
      const extension = publish(source, () =>
        source.insert({ value: ['d', 'e'], at: 3 })
      )
      // Fragment the receiver while the author still sees an intact extension endpoint.
      const deletion = publish(target, () =>
        target.remove({ start: 1, end: 2 })
      )
      expect(
        observe(target, () => target.apply(structuredClone(extension))).changes
      ).toEqual([[2, 2, ['d', 'e']]])
      const acknowledged = observe(source, () =>
        source.apply(structuredClone(deletion))
      )!
      if (acknowledged.gossip) target.apply(acknowledged.gossip)
      for (const p of [source, target]) {
        expect(p.footage()).toEqual(['a', 'c', 'd', 'e'])
        expect(
          new Projection<'list', string>({
            mode: 'list',
            authorID: 3,
            trustedSequence: structuredClone(p.sequence()),
          }).footage()
        ).toEqual(p.footage())
      }
      expect(
        observe(target, () => target.apply(structuredClone(extension))).changes
      ).toEqual([])
    }
  )
  it('keeps extending an intact local insertion before an existing tail', () => {
    const source = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: makeSequence([], [[[0, 0, 0, 100, 0, 1], ['tail']]]),
    })
    const target = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: source.sequence(),
    })
    for (let i = 0; i < 30; ++i)
      target.apply(
        structuredClone(
          publish(source, () => source.insert({ value: [String(i)], at: i }))
        )
      )
    expect(sequenceInsertions(source.sequence())).toHaveLength(2)
    expect(target.footage()).toEqual(source.footage())
    expect(source.footage()).toEqual([
      ...Array.from({ length: 30 }, (_, i) => String(i)),
      'tail',
    ])
  })
  it('grows one insertion and sends only the new six-word suffix', () => {
    const local = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const remote = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const initialFootage = ['a', 'b']
    const initial = publish(local, () =>
      local.insert({ value: initialFootage, at: 0 })
    )
    remote.apply(initial)
    // Earlier retained content and caller Footage must remain isolated from the next extension.
    const snapshot = local.sequence()
    const incoming = ['c', 'd']
    const extension = publish(local, () =>
      local.insert({ value: incoming, at: 2 })
    )
    const parent = gossipInsertions(initial)[0][0]
    const words = gossipInsertions(extension)[0][0]
    expect(words).toEqual([
      parent[3],
      parent[4],
      2,
      parent[3],
      parent[4] + 2,
      2,
    ])
    expect(gossipInsertions(extension)[0][1]).toBe(incoming)
    expect(observe(remote, () => remote.apply(extension)).changes).toEqual([
      [2, 2, incoming],
    ])
    expect(local.footage()).toEqual(['a', 'b', 'c', 'd'])
    expect(remote.footage()).toEqual(local.footage())
    expect(sequenceInsertions(local.sequence())).toHaveLength(1)
    expect(sequenceInsertions(local.sequence())[0][0][5]).toBe(4)
    expect(sequenceInsertions(snapshot)[0][1]).toEqual(['a', 'b'])
    expect(initialFootage).toEqual(['a', 'b'])
    expect(
      new Projection<'list', string>({
        mode: 'list',
        authorID: 3,
        trustedSequence: local.sequence(),
      }).footage()
    ).toEqual(local.footage())
  })
  it('preserves earlier snapshots after subsequent extensions', () => {
    const p = new Projection<'list', number>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    for (let i = 0; i < 100; ++i) p.insert({ value: [i], at: p.length })
    const snapshot = p.sequence()
    for (let i = 100; i < 200; ++i) p.insert({ value: [i], at: p.length })
    expect(sequenceInsertions(snapshot)).toHaveLength(1)
    expect(sequenceInsertions(snapshot)[0][1]).toEqual(
      Array.from({ length: 100 }, (_, i) => i)
    )
    expect(sequenceInsertions(p.sequence())[0][1]).toEqual(
      Array.from({ length: 200 }, (_, i) => i)
    )
  })
  it('replays missing suffixes, duplicates, and dependencies in hostile delivery order', () => {
    const p = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const child: CoordinateInsertion<string> = [[100, 0, 5, 200, 0, 1], ['X']]
    // Deliver later extent and its child first; duplicate waiters must not materialize twice.
    for (const insertion of [second, child, second, root, first, first, root])
      expect(
        observe(p, () => p.apply([p.id, insertionFixture(insertion)]))
          .violations
      ).toEqual([])
    expect(p.footage()).toEqual(['a', 'b', 'c', 'd', 'e', 'X', 'f'])
    expect(
      new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: p.sequence(),
      }).footage()
    ).toEqual(p.footage())
  })
  it.each([50, 150])(
    'places endpoint children before the continuation for session %i',
    (session) => {
      const child: CoordinateInsertion<string> = [
        [100, 0, 2, session, 0, 1],
        ['X'],
      ]
      const orders = [
        [root, first, child, second],
        [root, child, first, second],
        [second, child, first, root],
      ]
      for (const entries of orders) {
        const p = new Projection<'list', string>({
          mode: 'list',
          authorID: 1,
          trustedSequence: emptySequence,
        })
        const visible: Array<string | undefined> = []
        for (const entry of entries) {
          const result = observe(p, () =>
            p.apply([p.id, insertionFixture(entry)])
          )!
          for (const [start, end, values = []] of result.changes)
            visible.splice(start, end - start, ...values)
          expect(p.footage()).toEqual(visible)
        }
        expect(p.footage()).toEqual(['a', 'b', 'X', 'c', 'd', 'e', 'f'])
        expect(
          new Projection<'list', string>({
            mode: 'list',
            authorID: 2,
            trustedSequence: p.sequence(),
          }).footage()
        ).toEqual(p.footage())
      }
    }
  )
  it('merges a longer insertion into a known prefix and ignores earlier Gossip', () => {
    const p = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    p.apply([p.id, insertionFixture(root)])
    const snapshot: Sequence<string, 'list'> = makeSequence(
      [],
      [
        [
          [0, 0, 0, 100, 0, 6],
          ['a', 'b', 'c', 'd', 'e', 'f'],
        ],
      ]
    )
    // Longer retained roots add only their unknown suffix; stale suffix Gossip becomes a no-op.
    expect(observe(p, () => p.merge(snapshot)).changes).toEqual([
      [2, 2, ['c', 'd', 'e', 'f']],
    ])
    for (const entry of [first, second, root])
      expect(
        observe(p, () => p.apply([p.id, insertionFixture(entry)])).changes
      ).toEqual([])
    expect(observe(p, () => p.merge(snapshot)).changes).toEqual([])
    expect(p.footage()).toEqual(sequenceInsertions(snapshot)[0][1])
  })
  it.each([false, true])(
    'starts a new insertion after fragmentation with compaction %s',
    (compact) => {
      const local = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      if (!compact) local.apply([local.id, acknowledgement([2])])
      const initial = publish(local, () =>
        local.insert({ value: ['a', 'b', 'c'], at: 0 })
      )
      const removal = publish(local, () => local.remove({ start: 1, end: 2 }))
      const extension = publish(local, () =>
        local.insert({ value: ['d', 'e'], at: local.length })
      )
      expect(gossipInsertions(extension)[0][0][4]).toBe(
        gossipInsertions(initial)[0][0][4] + 4
      )
      const remote = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      if (!compact) remote.apply([remote.id, acknowledgement([1])])
      for (const gossip of [extension, removal, initial])
        remote.apply(structuredClone(gossip))
      expect(remote.footage()).toEqual(['a', 'c', 'd', 'e'])
      expect(local.footage()).toEqual(remote.footage())
      for (const p of [local, remote])
        expect(
          new Projection<'list', string>({
            mode: 'list',
            authorID: 3,
            trustedSequence: p.sequence(),
          }).footage()
        ).toEqual(p.footage())
    }
  )
  it('extends after a concurrently removed endpoint', () => {
    const p = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    p.apply([p.id, acknowledgement([2]), insertionFixture(root)])
    p.apply([p.id, [insertion([100, 0, 0, 200, 0, -2 >>> 0])]])
    expect(p.length).toBe(0)
    expect(
      observe(p, () => p.apply([p.id, insertionFixture(first)])).changes
    ).toEqual([[0, 0, ['c', 'd']]])
    expect(p.footage()).toEqual(['c', 'd'])
    expect(
      observe(p, () =>
        p.apply([p.id, [insertion([100, 0, 3, 300, 0, 1]), ['X']]])
      ).changes
    ).toEqual([[1, 1, ['X']]])
    expect(p.footage()).toEqual(['c', 'X', 'd'])
    expect(
      new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: p.sequence(),
      }).footage()
    ).toEqual(p.footage())
  })
  it('preserves insertion splices when a root and its extensions arrive in one batch', () => {
    const p = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const gossip: Gossip<string, 'list'> = [
      p.id,
      ...[root, first, second].map(insertionFixture),
    ]
    expect(observe(p, () => p.apply(gossip)).changes).toEqual([
      [0, 0, ['a', 'b']],
      [2, 2, ['c', 'd']],
      [4, 4, ['e', 'f']],
    ])
    expect(p.footage()).toEqual(['a', 'b', 'c', 'd', 'e', 'f'])
    expect(sequenceInsertions(p.sequence())).toHaveLength(1)
  })
})
