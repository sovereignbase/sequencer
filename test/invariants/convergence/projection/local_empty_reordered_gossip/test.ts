import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Empty local views retain the history needed by disconnected peers. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
/** Compares bulk, bounded and indexed reads without inspecting native traversal state. */
const expect_projection = (
  projection: Projection<'list', number>,
  expected: (number | undefined)[]
) => {
  expect(projection.length).toBe(expected.length)
  expect(projection.footage()).toEqual(expected)
  for (let index = expected.length - 1; index >= 0; --index) {
    expect(projection.frame({ at: index })).toBe(expected[index])
    expect(
      projection.footage({ inclusiveStart: index, exclusiveEnd: index + 1 })
    ).toEqual([expected[index]])
  }
}
describe('local emptying and reordered gossip', () => {
  it.each([0, 1])(
    'retains the old anchor when a disconnected peer inserts at %i',
    (at) => {
      const author = new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const remote = new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      const replay = new Projection<'list', number>({
        mode: 'list',
        authorID: 3,
        trustedSequence: emptySequence,
      })
      const replicas = [author, remote, replay]
      try {
        for (const projection of replicas)
          projection.apply([
            projection.id,
            acknowledgement([1]),
            acknowledgement([2]),
            acknowledgement([3]),
            acknowledgement([4]),
          ])
        const root = publish(author, () => author.insert({ value: [1], at: 0 }))
        remote.apply(root)
        replay.apply(root)
        const removal = publish(author, () => author.remove())
        const insertion = publish(author, () =>
          author.insert({ value: [2], at: 0 })
        )
        // The disconnected Authors have not acknowledged the removed origin.
        const restored = new Projection<'list', number>({
          mode: 'list',
          authorID: 4,
          trustedSequence: author.sequence(),
        })
        replicas.push(restored)
        const concurrent = publish(remote, () =>
          remote.insert({ value: [3], at })
        )
        replay.apply(removal)
        replay.apply(insertion)
        replay.apply(concurrent)
        author.apply(concurrent)
        remote.apply(removal)
        remote.apply(insertion)
        restored.apply(concurrent)
        const expected = replay.footage()
        expect(expected).toHaveLength(2)
        expect(expected).toEqual(expect.arrayContaining([2, 3]))
        for (const projection of replicas) {
          expect_projection(projection, expected)
          projection.apply(concurrent)
          projection.apply(insertion)
          expect_projection(projection, expected)
          const hydrated = new Projection<'list', number>({
            mode: 'list',
            authorID: 5,
            trustedSequence: projection.sequence(),
          })
          try {
            expect_projection(hydrated, expected)
          } finally {
            hydrated.destroy()
          }
        }
      } finally {
        for (const projection of replicas) projection.destroy()
      }
    }
  )
  it('keeps bulk and indexed reads convergent after disconnected edits and duplicate delivery', () => {
    const seed = new Projection<'list', number>({
      mode: 'list',
      authorID: 100,
      trustedSequence: emptySequence,
    })
    seed.insert({ value: [1, 2, 3, 4], at: 0 })
    const snapshot = seed.sequence()
    seed.destroy()
    const peers = [1, 2, 3].map(
      (author) =>
        new Projection<'list', number>({
          mode: 'list',
          authorID: author,
          trustedSequence: snapshot,
        })
    )
    for (const peer of peers)
      peer.apply([
        peer.id,
        acknowledgement([1]),
        acknowledgement([2]),
        acknowledgement([3]),
      ])
    const deltas: Gossip<number, 'list'>[] = []
    let state = 1
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      return state >>> 8
    }
    let expected: (number | undefined)[] | undefined
    try {
      for (let step = 0; step < 60; ++step) {
        const peer = peers[random() % 3]
        const length = peer.length
        const at = random() % (length + 1)
        const value = random() % 100
        const count = Math.min(random() % 3, length - at)
        let delta: Gossip<number, 'list'> | undefined
        switch (random() % 5) {
          case 0:
            delta = publish(peer, () =>
              peer.insert({ value: [value], at: length })
            )
            break
          case 1:
            delta = publish(peer, () => peer.insert({ value: [value], at: 0 }))
            break
          case 2:
            delta = count
              ? publish(peer, () =>
                  peer.replace({ value: [value], start: at, end: at + count })
                )
              : publish(peer, () => peer.insert({ value: [value], at }))
            break
          case 3:
            if (length)
              delta = publish(peer, () =>
                peer.remove({ start: length - 1, end: length })
              )
            break
          case 4:
            if (length)
              delta = publish(peer, () =>
                peer.replace({
                  value: [value],
                  start: at % length,
                  end: (at % length) + 1,
                })
              )
            break
        }
        if (delta) deltas.push(structuredClone(delta))
        for (let index = 0; index < peer.length; ++index)
          peer.frame({ at: index })
      }
      for (const [index, peer] of peers.entries()) {
        const order = deltas.slice()
        for (let i = order.length - 1; i > 0; --i) {
          const j = random() % (i + 1)
          ;[order[i], order[j]] = [order[j], order[i]]
        }
        const replay = new Projection<'list', number>({
          mode: 'list',
          authorID: 200 + index,
          trustedSequence: snapshot,
        })
        try {
          replay.apply([
            replay.id,
            acknowledgement([1]),
            acknowledgement([2]),
            acknowledgement([3]),
          ])
          for (const delta of [...order, ...order]) {
            expect(observe(peer, () => peer.apply(delta)).violations).toEqual(
              []
            )
            expect(
              observe(replay, () => replay.apply(delta)).violations
            ).toEqual([])
          }
          expected ??= replay.footage()
          expect(expected).toHaveLength(14)
          expect_projection(replay, expected)
          expect_projection(peer, expected)
          const hydrated = new Projection<'list', number>({
            mode: 'list',
            authorID: 300 + index,
            trustedSequence: peer.sequence(),
          })
          try {
            expect_projection(hydrated, expected)
          } finally {
            hydrated.destroy()
          }
        } finally {
          replay.destroy()
        }
      }
    } finally {
      for (const peer of peers) peer.destroy()
    }
  })
})
