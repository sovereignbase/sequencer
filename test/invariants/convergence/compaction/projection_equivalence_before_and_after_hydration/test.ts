import { sequenceMetadata } from '../../../../../benchmark/.shared/sequence.ts'
import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, gossipInsertions } from '../../../../.shared/cues.ts'
/** Snapshot compression must preserve visible content, retained child order and subsequent editing. */
import {
  makeSequence,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
it('retains repeated middle replacements before an older mask', () => {
  const session = 4294967294
  const state = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: makeSequence([
      [[0, 0, 0, session, 0, 1], [1]],
      [[session, 0, 1, session, 2, 79], new Array(79).fill(79)],
      [[session, 2, 79, session, 82, 1], [1]],
    ]),
  })

  for (let i = 0; i < 8; ++i) state.replace({ value: [i], start: 1, end: 2 })
  const expected = [1, 7, ...new Array(78).fill(79), 1]
  expect(state.length).toBe(81)
  expect(state.footage()).toEqual(expected)
  const restored = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: state.sequence(),
  })
  expect(restored.footage()).toEqual(expected)
  restored.destroy()
  state.destroy()
})
describe('projection equivalence before and after hydration', () => {
  it('preserves distant removals from different Sessions', () => {
    const peers = [1, 2, 3].map(
      (author) =>
        new Projection<'text', string>({
          mode: 'text',

          trustedSequence: [emptySequence[0], emptySequence[1], ''],
        })
    )
    let hydrated: Projection<'text', string> | undefined
    try {
      const local = peers[0],
        text = 'abcdefghijklmnopqrstuvwxyz'.repeat(160)
      const roots = [
        local.id,
        ...publish(local, () => local.insert({ value: text, at: 0 })).slice(1),
        ...publish(local, () => local.insert({ value: 'H', at: 0 })).slice(1),
      ]
      for (const peer of peers.slice(1)) peer.apply(roots)
      const removals = [
        local.id,
        ...publish(local, () => local.remove({ start: 101, end: 121 })).slice(
          1
        ),
        ...publish(local, () => local.remove({ start: 2981, end: 3001 })).slice(
          1
        ),
      ]
      for (const peer of peers.slice(1)) {
        const reply = observe(peer, () => peer.apply(removals))!
      }

      local.apply(
        publish(peers[1], () => peers[1].remove({ start: 50, end: 60 }))
      )
      const expected = local.footage({})
      expect(expected.length).toBe(text.length + 1 - 50)
      expect(
        sequenceMetadata(local.sequence()[1]).insertions.filter(
          (words) => (words[5] | 0) < 0
        )
      ).toHaveLength(3)
      hydrated = new Projection<'text', string>({
        mode: 'text',

        trustedSequence: local.sequence(),
      })
      expect(hydrated.footage({})).toBe(expected)
      const middle = Math.floor(expected.length / 2)
      hydrated.insert({ value: 'Z', at: middle })
      expect(hydrated.footage({})).toBe(
        expected.slice(0, middle) + 'Z' + expected.slice(middle)
      )
    } finally {
      hydrated?.destroy()
      for (const peer of peers) peer.destroy()
    }
  })
  it('preserves repeated head replacements and the next edit', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })

    projection.insert({ value: ['a', 'b'], at: 0 })
    projection.replace({ value: ['x', 'y'], start: 0, end: 1 })
    projection.replace({ value: ['z'], start: 0, end: 2 })
    const snapshot = structuredClone(projection.sequence())
    expect(
      sequenceInsertions(snapshot).some(
        (entry) => ((entry[0] as ReadonlyArray<number>)[5] | 0) < 0
      )
    ).toBe(true)
    const hydrated = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    hydrated.insert({ value: ['head'], at: 0 })
    expect(hydrated.footage()).toEqual(['head', 'z', 'b'])
    expect(hydrated.frame({ at: 1 })).toBe('z')
  })
  it('preserves insertion order', () => {
    const base = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    const root = publish(base, () => base.insert({ value: ['tail'], at: 0 }))
    const original = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    original.apply(root)
    const branch = publish(original, () =>
      original.insert({ value: ['old'], at: 0 })
    )
    const local = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    const remote = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    for (const projection of [local, remote]) {
      projection.apply(root)
      projection.apply(branch)
    }
    const removal = publish(local, () => local.remove({ start: 0, end: 1 }))
    const insertion = publish(local, () =>
      local.insert({ value: ['X'], at: 0 })
    )
    const concurrent = publish(remote, () =>
      remote.insert({ value: ['Y'], at: 1 })
    )
    local.apply(concurrent)
    // The local edit uses the removed region's free endpoint.
    expect(gossipInsertions(insertion)[0][0].slice(0, 3)).toEqual([
      gossipInsertions(removal)[0][0][3],
      gossipInsertions(removal)[0][0][4],
      1,
    ])
    const before = local.footage()
    expect(before).toEqual(['Y', 'X', 'tail'])

    const snapshot = local.sequence()
    expect(
      sequenceInsertions(snapshot).some(
        (entry) =>
          (entry[0] as ReadonlyArray<number>)[3] ===
            gossipInsertions(removal)[0][0][3] &&
          ((entry[0] as ReadonlyArray<number>)[5] | 0) < 0
      )
    ).toBe(true)

    expect(local.footage()).toEqual(before)
    const hydrated = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    expect(hydrated.footage()).toEqual(before)
    expect(
      new Projection<'list', string>({
        mode: 'list',

        trustedSequence: hydrated.sequence(),
      }).footage()
    ).toEqual(before)
  })
  it('preserves children at distinct removed points', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: makeSequence([
        [
          [0, 0, 0, 100, 0, 4],
          ['a', 'b', 'c', 'tail'],
        ],
        [[100, 0, 1, 200, 0, 1], ['A']],
        [[100, 0, 2, 300, 0, 1], ['B']],
      ]),
    })
    expect(projection.footage()).toEqual(['a', 'A', 'b', 'B', 'c', 'tail'])
    projection.remove({ start: 4, end: 5 })
    projection.remove({ start: 2, end: 3 })
    projection.remove({ start: 0, end: 1 })
    expect(projection.footage()).toEqual(['A', 'B', 'tail'])
    // Export may discard eligible history, but the live Projection and retained child ordering stay unchanged.
    const snapshot = projection.sequence()
    expect(
      sequenceInsertions(snapshot).some(
        (entry) => ((entry[0] as ReadonlyArray<number>)[5] | 0) < 0
      )
    ).toBe(true)
    expect(snapshot[2]?.filter((value) => value !== undefined)).toEqual([
      'tail',
      'A',
      'B',
    ])
    const hydrated = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    expect(hydrated.footage()).toEqual(['A', 'B', 'tail'])
    hydrated.insert({ value: ['X'], at: 1 })
    expect(hydrated.footage()).toEqual(['A', 'X', 'B', 'tail'])
    expect(
      new Projection<'list', string>({
        mode: 'list',

        trustedSequence: hydrated.sequence(),
      }).footage()
    ).toEqual(['A', 'X', 'B', 'tail'])
  })
  it('retains children of fully overlapped masks', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: makeSequence([
        [
          [0, 0, 0, 100, 0, 2],
          ['a', 'b'],
        ],
        [[100, 0, 0, 200, 0, 4294967294]],
        [[100, 0, 0, 300, 0, 4294967294]],
        [[300, 0, 2, 400, 0, 1], ['X']],
      ]),
    })
    expect(projection.footage()).toEqual(['X'])
    // Export may discard eligible history, but the live Projection and retained child ordering stay unchanged.
    const snapshot = projection.sequence()
    expect(
      sequenceInsertions(snapshot).some(
        (entry) => (entry[0] as ReadonlyArray<number>)[3] === 300
      )
    ).toBe(true)
    expect(
      sequenceInsertions(snapshot).some(
        (entry) => (entry[0] as ReadonlyArray<number>)[3] === 200
      )
    ).toBe(true)
    expect(
      new Projection<'list', string>({
        mode: 'list',

        trustedSequence: snapshot,
      }).footage()
    ).toEqual(['X'])
  })
  it('retains children of an overlapping mask after full target removal', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: makeSequence([
        [
          [0, 0, 0, 100, 0, 4],
          ['a', 'b', 'c', 'd'],
        ],
        [[100, 0, 0, 200, 0, -4 >>> 0]],
        [[100, 0, 1, 300, 0, -2 >>> 0]],
        [[300, 0, 2, 400, 0, 1], ['X']],
        [[100, 0, 4, 500, 0, 1], ['Y']],
      ]),
    })
    const hydrated = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: projection.sequence(),
    })
    expect(projection.footage()).toEqual(['X', 'Y'])
    expect(hydrated.footage()).toEqual(['X', 'Y'])
    expect(
      sequenceInsertions(projection.sequence()).map(([words]) => words[3])
    ).toEqual([100, 200, 300, 400, 500])
    hydrated.insert({ value: ['Z'], at: 1 })
    expect(hydrated.footage()).toEqual(['X', 'Z', 'Y'])
    hydrated.destroy()
    projection.destroy()
  })
})
