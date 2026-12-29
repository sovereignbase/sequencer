import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Plain arrays model visible edits and consumer Splices; acknowledgement membership selects both compaction modes. */
import * as fc from 'fast-check'
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
/** Generates valid edit intent; selectors resolve against the author's current visible length. */
const operation = fc.record({
  kind: fc.constantFrom('insert', 'remove', 'replace', 'hydrate'),
  author: fc.integer({ min: 0, max: 1 }),
  boundary: fc.constantFrom('head', 'middle', 'tail', 'random'),
  index: fc.nat(),
  width: fc.integer({ min: 1, max: 12 }),
  frames: fc.integer({ min: 0, max: 8 }),
  whole: fc.boolean(),
  read: fc.boolean(),
})
it('reports a head insertion at zero after resolving a free original zero in the middle', () => {
  const peers = [
    new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    }),
    new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    }),
  ]
  peers.map((peer) =>
    peer.apply([
      peer.id,
      acknowledgement([1]),
      acknowledgement([2]),
      acknowledgement([3]),
    ])
  )
  const deliver = (
    author: number,
    update: import('../../../../../src/typescript/class.js').Gossip<
      string,
      'list'
    >
  ) => {
    const result = observe(peers[1 - author], () =>
      peers[1 - author].apply(structuredClone(update))
    )!
    if (result.gossip) peers[author].apply(result.gossip)
    return result.changes
  }
  const initial = Array.from({ length: 41 }, (_, index) => `initial:${index}`)
  deliver(
    0,
    publish(peers[0], () => peers[0].insert({ value: initial.slice(), at: 0 }))
  )
  deliver(
    0,
    publish(peers[0], () => peers[0].remove({ start: 0, end: 2 }))
  )
  deliver(
    0,
    publish(peers[0], () => peers[0].insert({ value: ['X', 'Y', 'Z'], at: 0 }))
  )
  deliver(
    0,
    publish(peers[0], () =>
      peers[0].replace({
        value: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
        start: 0,
        end: 8,
      })
    )
  )
  deliver(
    0,
    publish(peers[0], () => peers[0].insert({ value: ['U', 'V'], at: 21 }))
  )
  deliver(
    0,
    publish(peers[0], () => peers[0].remove({ start: 42, end: 43 }))
  )
  deliver(
    0,
    publish(peers[0], () => peers[0].remove({ start: 20, end: 22 }))
  )
  for (const peer of peers) {
    peer.footage()
    for (let index = peer.length - 1; index >= 0; --index)
      peer.frame({ at: index })
    peer.footage({ inclusiveStart: 0, exclusiveEnd: 2 })
  }
  deliver(
    1,
    publish(peers[1], () => peers[1].insert({ value: ['M'], at: 20 }))
  )
  expect(
    deliver(
      0,
      publish(peers[0], () => peers[0].insert({ value: ['H'], at: 0 }))
    )
  ).toEqual([[0, 0, ['H']]])
  const expected = [
    'H',
    'a',
    'b',
    'c',
    'd',
    'e',
    'f',
    'g',
    ...initial.slice(7, 20),
    'M',
    'V',
    ...initial.slice(21, 40),
  ]
  for (const peer of peers) {
    expect(peer.footage()).toEqual(expected)
    for (let index = expected.length - 1; index >= 0; --index)
      expect(peer.frame({ at: index })).toBe(expected[index])
  }
})
it('uses masked interior boundaries independently of Session order', () => {
  fc.assert(
    fc.property(fc.integer(), (base) => {
      const { peers, values, next } = maskedInterior(base)
      try {
        const expected = [...values.slice(0, 9), next, ...values.slice(9)]
        const gossip = publish(peers[1], () =>
          peers[1].insert({ value: [next], at: 9 })
        )
        expect(peers[1].footage()).toEqual(expected)
        const result = observe(peers[0], () =>
          peers[0].apply(structuredClone(gossip))
        )
        expect(result.violations).toEqual([])
        expect(result.changes).toEqual([[9, 9, [next]]])
        expect(peers[0].footage()).toEqual(expected)
      } finally {
        peers.forEach((peer) => peer.destroy())
      }
    }),
    { numRuns: 100 }
  )
})

it.each([false, true])(
  'matches array editing and consumer splices with compaction %s',
  { timeout: globalThis.__sequencerSanitizers ? 1_200_000 : 300_000 },
  (compact) => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 64 }),
        fc.array(operation, { minLength: 1, maxLength: 100, size: 'medium' }),
        (initialLength, operations) => {
          let peers = [
            new Projection<'list', string>({
              mode: 'list',
              authorID: 1,
              trustedSequence: emptySequence,
            }),
            new Projection<'list', string>({
              mode: 'list',
              authorID: 2,
              trustedSequence: emptySequence,
            }),
          ]
          /** Reestablishes Author membership after hydration; a silent third Author blocks compaction. */
          const registerAuthors = () => {
            for (const peer of peers) {
              peer.apply([
                peer.id,
                acknowledgement([1]),
                acknowledgement([2]),
                ...(compact ? [] : [acknowledgement([3])]),
              ])
            }
          }
          registerAuthors()
          const expected = Array.from(
            { length: initialLength },
            (_, i) => `initial:${i}`
          )
          const views: Array<Array<string | undefined>> = [
            expected.slice(),
            expected.slice(),
          ]
          if (initialLength)
            peers[1].apply(
              structuredClone(
                publish(peers[0], () =>
                  peers[0].insert({ value: expected.slice(), at: 0 })
                )
              )
            )
          /** Verifies bulk and reverse indexed reads against the independent array model. */
          const check = (peer: Projection<'list', string>) => {
            expect(peer.length).toBe(expected.length)
            expect(peer.footage()).toEqual(expected)
            const positions = Array.from(
              { length: expected.length },
              (_, index) => expected.length - 1 - index
            )
            const read = positions.map((index) => peer.frame({ at: index }))
            expect(read).toEqual(expected.slice().reverse())
          }
          for (const [step, op] of operations.entries()) {
            if (op.kind === 'hydrate') {
              peers = peers.map((peer, index) => {
                const sequence = structuredClone(peer.sequence())
                peer.destroy()
                return new Projection<'list', string>({
                  mode: 'list',
                  authorID: index + 1,
                  trustedSequence: sequence,
                })
              })
              registerAuthors()
            } else {
              const author = peers[op.author]
              const receiver = peers[1 - op.author]
              const limit = expected.length - (op.kind === 'insert' ? 0 : 1)
              if (limit < 0) continue
              const at =
                op.boundary === 'head'
                  ? 0
                  : op.boundary === 'tail'
                    ? limit
                    : op.boundary === 'middle'
                      ? Math.floor(limit / 2)
                      : op.index % (limit + 1)
              const start = op.kind !== 'insert' && op.whole ? 0 : at
              const end = op.whole
                ? expected.length - 1
                : Math.min(expected.length - 1, start + op.width - 1)
              const frames = Array.from(
                {
                  length:
                    op.kind === 'insert' ? Math.max(1, op.frames) : op.frames,
                },
                (_, frame) => `${step}:${frame}`
              )
              const gossip =
                op.kind === 'insert'
                  ? publish(author, () =>
                      author.insert({ value: frames, at: start })
                    )
                  : op.kind === 'remove'
                    ? publish(author, () =>
                        author.remove({ start, end: end + 1 })
                      )
                    : publish(author, () =>
                        author.replace({ value: frames, start, end: end + 1 })
                      )
              expected.splice(
                start,
                op.kind === 'insert' ? 0 : end - start + 1,
                ...(op.kind === 'remove' ? [] : frames)
              )
              views[op.author] = expected.slice()
              const result = observe(receiver, () =>
                receiver.apply(structuredClone(gossip))
              )!
              expect(result).toBeDefined()
              // Splice ends are exclusive; this view applies only reported remote mutations.
              for (const [from, to, values] of result.changes)
                views[1 - op.author].splice(from, to - from, ...(values ?? []))
              if (result.gossip) author.apply(result.gossip)
            }
            for (let index = 0; index < peers.length; ++index) {
              expect(peers[index].length).toBe(expected.length)
              expect(views[index]).toEqual(expected)
              if (op.read) {
                check(peers[index])
                if (expected.length) {
                  const start = op.index % expected.length
                  const end = Math.min(
                    expected.length - 1,
                    start + op.width - 1
                  )
                  expect(
                    peers[index].footage({
                      inclusiveStart: start,
                      exclusiveEnd: end + 1,
                    })
                  ).toEqual(expected.slice(start, end + 1))
                }
              }
            }
          }
          peers.map(check)
          peers.map((peer) => peer.destroy())
        }
      ),
      // Every run explores 1,024 fresh histories independently in each compaction mode.
      { numRuns: 1024 }
    )
  }
)

/** Preserves mask anchors through registered offline membership and models each setup edit. */
function maskedInterior(base: number) {
  const peers = [1, 2].map(
    (authorID) =>
      new Projection<'list', number>({
        mode: 'list',
        authorID,
        trustedSequence: emptySequence,
      })
  )
  for (const peer of peers)
    peer.apply([
      peer.id,
      acknowledgement([1]),
      acknowledgement([2]),
      acknowledgement([3]),
    ])
  const steps = [
    [0, 0, 3],
    [1, 2, 8],
    [0, 0, 1],
    [5, 0, 1],
    [0, 0, 5],
    [15, 1, 0],
    [0, 0, 2],
    [17, 0, 1],
    [18, 0, 1],
    [19, 0, 1],
    [9, 4, 0],
  ] as const
  const values: number[] = []
  let next = base
  for (const [at, removed, count] of steps) {
    const frames = Array.from({ length: count }, () => next++)
    const gossip = publish(peers[0], () => {
      if (removed) {
        if (count)
          peers[0].replace({ value: frames, start: at, end: at + removed })
        else peers[0].remove({ start: at, end: at + removed })
      } else peers[0].insert({ value: frames, at })
    })
    values.splice(at, removed, ...frames)
    const result = observe(peers[1], () =>
      peers[1].apply(structuredClone(gossip))
    )
    if (result.gossip) peers[0].apply(result.gossip)
  }
  return { peers, values, next }
}
