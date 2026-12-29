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
/** Active Authors gate whole-Session compaction; discarded anchors are not retained history. */
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import {
  sequenceFrontiers,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
/** Replays public Splices against the consumer's previous visible sequence. */

it.each([false, true])(
  'continues editing from a shared compacted checkpoint, structured clone %s',
  (json) => {
    let author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    author.insert({ value: ['a', 'b', 'c'], at: 0 })
    let remote = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: author.sequence(),
    })
    try {
      for (const peer of [author, remote])
        peer.apply([peer.id, acknowledgement([1]), acknowledgement([2])])
      const received = observe(remote, () =>
        remote.apply(publish(author, () => author.remove({ start: 1, end: 2 })))
      )!
      author.apply(received.gossip)
      const snapshot = author.sequence()
      expect(snapshot[2]).toEqual(['a', 'c'])
      expect(
        sequenceInsertions(snapshot).every((entry) => (entry[0][5] | 0) > 0)
      ).toBe(true)
      author.destroy()
      remote.destroy()
      const retained = json ? structuredClone(snapshot) : snapshot
      author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: retained,
      })
      remote = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: retained,
      })
      const consumer = remote.footage()
      for (const [start, end, length] of replay(
        consumer,
        observe(remote, () =>
          remote.apply(
            publish(author, () => author.insert({ value: ['X'], at: 2 }))
          )
        )
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(author.footage()).toEqual(['a', 'c', 'X'])
      expect(consumer).toEqual(author.footage())
      const localConsumer = author.footage()
      for (const [start, end, length] of replay(
        localConsumer,
        observe(author, () =>
          author.apply(
            publish(remote, () => remote.insert({ value: ['Y'], at: 1 }))
          )
        )
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(localConsumer).toEqual(remote.footage())
    } finally {
      author.destroy()
      remote.destroy()
    }
  }
)
it("retains an offline Author's anchors until its history and acknowledgement arrive", () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  author.insert({ value: ['a', 'b', 'c'], at: 0 })
  const remote = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: author.sequence(),
  })
  for (const peer of [author, remote])
    peer.apply([peer.id, acknowledgement([1]), acknowledgement([2])])
  const child = publish(remote, () => remote.insert({ value: ['X'], at: 1 }))
  const removal = publish(author, () => author.remove())
  const snapshot = author.sequence()
  expect(
    sequenceInsertions(snapshot).some((entry) => (entry[0][5] | 0) < 0)
  ).toBe(true)
  const restored = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: snapshot,
  })
  try {
    const consumer = restored.footage()
    for (const [start, end, length] of replay(
      consumer,
      observe(restored, () => restored.apply(child))
    )) {
      expect(start).toBeGreaterThanOrEqual(0)
      expect(end).toBeLessThanOrEqual(length)
    }
    expect(consumer).toEqual(['X'])
    const received = observe(remote, () => remote.apply(removal))!
    restored.apply(received.gossip)
    const compacted = restored.sequence()
    expect(
      sequenceInsertions(compacted).every((entry) => (entry[0][5] | 0) > 0)
    ).toBe(true)
    expect(compacted[2]).toEqual(['X'])
    const hydrated = new Projection<'list', string>({
      mode: 'list',
      authorID: 3,
      trustedSequence: compacted,
    })
    try {
      expect(hydrated.footage()).toEqual(['X'])
    } finally {
      hydrated.destroy()
    }
  } finally {
    author.destroy()
    remote.destroy()
    restored.destroy()
  }
})
it('keeps all masks until every active Author reports the complete removal Session', () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  author.insert({ value: ['a', 'b', 'c'], at: 0 })
  const remote = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: author.sequence(),
  })
  for (const peer of [author, remote])
    peer.apply([peer.id, acknowledgement([1]), acknowledgement([2])])
  try {
    const first = publish(author, () => author.remove({ start: 0, end: 1 }))
    author.apply(observe(remote, () => remote.apply(first)).gossip)
    const second = publish(author, () => author.remove({ start: 0, end: 1 }))
    const retained = author.sequence()
    expect(
      sequenceInsertions(retained).filter((entry) => (entry[0][5] | 0) < 0)
    ).toHaveLength(2)
    author.apply(observe(remote, () => remote.apply(second)).gossip)
    const compacted = author.sequence()
    expect(
      sequenceInsertions(compacted).every((entry) => (entry[0][5] | 0) > 0)
    ).toBe(true)
    expect(compacted[2]).toEqual(['c'])
    expect(sequenceFrontiers(compacted)).toEqual([[1], [2]])
  } finally {
    author.destroy()
    remote.destroy()
  }
})
it.each(['empty', 'prefix', 'complete'] as const)(
  'merges a compacted checkpoint into %s retained history',
  (history) => {
    let author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const remote = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    try {
      author.insert({ value: ['a', 'b'], at: 0 })
      author.insert({ value: ['c', 'd', 'e', 'f'], at: 2 })
      author.remove({ start: 1, end: 4 })
      const snapshot = structuredClone(author.sequence())
      expect(snapshot[2]).toEqual(['a', 'e', 'f'])
      // The joining Author receives this checkpoint's coordinates, never a prefix
      // from the discarded coordinate space that preceded compaction.
      const entries = sequenceInsertions(snapshot)
      if (history === 'prefix') {
        const words = Array.from(entries[0][0])
        words[5] = 1
        remote.apply([remote.id, [insertion(words), ['a']]])
      } else if (history === 'complete')
        remote.apply([remote.id, ...entries.map(insertionFixture)])
      author.destroy()
      author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: snapshot,
      })
      author.apply([author.id, acknowledgement([2])])
      const consumer = remote.footage()
      for (const [start, end, length] of replay(
        consumer,
        observe(remote, () => remote.merge(snapshot))
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(consumer).toEqual(['a', 'e', 'f'])
      expect(remote.footage()).toEqual(consumer)
      for (const [start, end, length] of replay(
        consumer,
        observe(remote, () => remote.merge(snapshot))
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(consumer).toEqual(remote.footage())
      for (const [start, end, length] of replay(
        author.footage(),
        observe(author, () =>
          author.apply(
            publish(remote, () => remote.insert({ value: ['X'], at: 1 }))
          )
        )
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(remote.footage()).toEqual(author.footage())
    } finally {
      author.destroy()
      remote.destroy()
    }
  }
)
it('discards repeated acknowledged replacements without retaining their mask identities', () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  author.insert({ value: ['root', 'tail'], at: 0 })
  let small = 0
  try {
    for (let n = 0; n < 1000; ++n) {
      author.replace({ value: [String(n)], start: 1, end: 2 })
      if (n === 99) small = author.sequence()[1].length
    }
    const snapshot = author.sequence()
    expect(snapshot[1].byteLength).toBeLessThanOrEqual(small + 8)
    expect(snapshot[2]).toEqual(['root', '999'])
    expect(sequenceInsertions(snapshot)).toHaveLength(2)
    expect(
      sequenceInsertions(snapshot).every((entry) => (entry[0][5] | 0) > 0)
    ).toBe(true)
    const restored = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: structuredClone(snapshot),
    })
    try {
      expect(restored.footage()).toEqual(author.footage())
    } finally {
      restored.destroy()
    }
  } finally {
    author.destroy()
  }
})
it.each([false, true])(
  'releases a pending extension from an uncompacted snapshot, known prefix %s',
  (known) => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const remote = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const snapshotAuthor = new Projection<'list', string>({
      mode: 'list',
      authorID: 3,
      trustedSequence: emptySequence,
    })
    for (const peer of [author, remote, snapshotAuthor])
      peer.apply([
        peer.id,
        acknowledgement([1]),
        acknowledgement([2]),
        acknowledgement([3]),
      ])
    try {
      const prefix = publish(author, () =>
        author.insert({ value: ['a', 'b'], at: 0 })
      )
      if (known) remote.apply(prefix)
      const extension = publish(author, () =>
        author.insert({ value: ['c', 'd'], at: 2 })
      )
      remote.apply(
        publish(author, () => author.insert({ value: ['e', 'f'], at: 4 }))
      )
      snapshotAuthor.apply(prefix)
      snapshotAuthor.apply(extension)
      snapshotAuthor.remove({ start: 1, end: 3 })
      const snapshot = snapshotAuthor.sequence()
      expect(
        sequenceInsertions(snapshot).some((entry) => (entry[0][5] | 0) < 0)
      ).toBe(true)
      const consumer = remote.footage()
      for (const [start, end, length] of replay(
        consumer,
        observe(remote, () => remote.merge(snapshot))
      )) {
        expect(start).toBeGreaterThanOrEqual(0)
        expect(end).toBeLessThanOrEqual(length)
      }
      expect(consumer).toEqual(['a', 'd', 'e', 'f'])
      expect(remote.footage()).toEqual(consumer)
    } finally {
      author.destroy()
      remote.destroy()
      snapshotAuthor.destroy()
    }
  }
)
it('keeps an exported compacted snapshot isolated from later removals', () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  author.insert({ value: ['a', 'b', 'c'], at: 0 })
  author.remove({ start: 0, end: 1 })
  const restored = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: author.sequence(),
  })
  try {
    restored.apply([restored.id, acknowledgement([3])])
    restored.remove({ start: 0, end: 1 })
    const snapshot = restored.sequence()
    const retained = structuredClone(snapshot)
    restored.remove({ start: 0, end: 1 })
    expect(snapshot).toEqual(retained)
    const hydrated = new Projection<'list', string>({
      mode: 'list',
      authorID: 4,
      trustedSequence: snapshot,
    })
    try {
      expect(hydrated.footage()).toEqual(['c'])
    } finally {
      hydrated.destroy()
    }
  } finally {
    author.destroy()
    restored.destroy()
  }
})
it("accepts a disconnected author's suffix while its acknowledgement blocks compaction", () => {
  const author = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  author.insert({ value: ['a', 'b', 'c'], at: 0 })
  let remover = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: author.sequence(),
  })
  for (const peer of [author, remover])
    peer.apply([peer.id, acknowledgement([1]), acknowledgement([2])])
  const removal = publish(remover, () => remover.remove())
  const snapshot = remover.sequence()
  expect(
    sequenceInsertions(snapshot).some((entry) => (entry[0][5] | 0) < 0)
  ).toBe(true)
  remover.destroy()
  remover = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: structuredClone(snapshot),
  })
  try {
    const suffix = publish(author, () =>
      author.insert({ value: ['X', 'Y'], at: 3 })
    )
    const consumer: string[] = []
    for (const [start, end, length] of replay(
      consumer,
      observe(remover, () => remover.apply(suffix))
    )) {
      expect(start).toBeGreaterThanOrEqual(0)
      expect(end).toBeLessThanOrEqual(length)
    }
    expect(consumer).toEqual(['X', 'Y'])
    expect(remover.footage()).toEqual(consumer)
    remover.apply(observe(author, () => author.apply(removal)).gossip)
    expect(
      sequenceInsertions(remover.sequence()).every(
        (entry) => (entry[0][5] | 0) > 0
      )
    ).toBe(true)
    const retained = structuredClone(suffix)
    remover.remove({ start: 0, end: 1 })
    expect(suffix).toEqual(retained)
    expect(remover.footage()).toEqual(['Y'])
  } finally {
    author.destroy()
    remover.destroy()
  }
})

function replay(
  values: Array<string | undefined>,
  result: ReturnType<typeof observe<string>>
) {
  const bounds: [number, number, number][] = []
  for (const [start, end, footage] of result.changes) {
    bounds.push([start, end, values.length])
    values.splice(start, end - start, ...(footage ?? []))
  }
  return bounds
}
