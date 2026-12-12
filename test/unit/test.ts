/** Public contracts: wire shape, range conventions, Footage ownership and native-handle lifetime. */
import {
  makeSequence,
  sequenceInsertions,
  sequenceFrontiers,
} from '../.shared/sequence.ts'
import { describe, expect, it } from 'vitest'
import { Projection, SequencerError } from '../../src/typescript/class.ts'
import type { Gossip, Insertion, Sequence } from '../../src/typescript/class.ts'
/** Stable known coordinates isolate API assertions from fresh native Session identities. */
const seed = (): Sequence<string> =>
  makeSequence(
    [],
    [
      [
        [0, 0, 0, 100, 0, 3],
        ['a', 'b', 'c'],
      ],
    ]
  )
/** Hydrates a fresh instance so preceding tests cannot move this fixture's traversal gate. */
const seeded = () => new Projection<string>(1, seed())
/** Replays authored Gossip against the same origin to verify its remote visible effect. */
function expectGossip(gossip: Gossip<string>, expected: string[]): void {
  const receiver = new Projection<string>(2, seed())
  expect(receiver.apply(gossip)).toBeDefined()
  expect(receiver.values()).toEqual(expected)
}
describe('Projection public API', () => {
  describe('SequencerError', () => {
    it('exposes an Error with a stable code and a package-prefixed default message', () => {
      const error = new SequencerError('PROJECTION_DESTROYED')
      expect(error).toBeInstanceOf(Error)
      expect(error).toMatchObject({
        name: 'SequencerError',
        code: 'PROJECTION_DESTROYED',
        message: '{@sovereignbase/sequencer} PROJECTION_DESTROYED',
      })
    })
    it('preserves custom detail and the original cause', () => {
      const cause = new Error('Underlying failure')
      const error = new SequencerError(
        'NATIVE_OPERATION_FAILED',
        'Operation failed.',
        { cause }
      )
      expect(error).toBeInstanceOf(SequencerError)
      expect(error.message).toBe('{@sovereignbase/sequencer} Operation failed.')
      expect(error.cause).toBe(cause)
    })
  })
  // Trusted hydration must retain flat Footage offsets without mutating the supplied snapshot.
  describe('constructor', () => {
    it('creates an empty projection for the supplied actor', () => {
      const projection = new Projection<string>(7)
      expect(projection.actorID).toBe(7)
      expect(projection.length()).toBe(0)
      expect(projection.values()).toEqual([])
    })
    it('hydrates a trusted Sequence', () => {
      const projection = new Projection<string>(7, seed())
      expect(projection.actorID).toBe(7)
      expect(projection.length()).toBe(3)
      expect(projection.values()).toEqual(['a', 'b', 'c'])
      const retained = seed()
      expect(
        new Projection<string>(8, [
          new Uint32Array(retained[0]),
          retained[1],
        ]).values()
      ).toEqual(['a', 'b', 'c'])
    })
    it('keeps a flat snapshot unchanged when an offset insertion is removed and extended', () => {
      const snapshot = makeSequence<string>(
        [[2]],
        [
          [
            [0, 0, 0, 100, 0, 2],
            ['a', 'b'],
          ],
          [
            [100, 0, 2, 200, 0, 2],
            ['c', 'd'],
          ],
        ]
      )
      const p = new Projection<string>(1, snapshot)
      p.remove(2, 2)
      p.apply([[[200, 0, 2, 200, 2, 1], ['e']]])
      expect(p.values()).toEqual(['a', 'b', 'd', 'e'])
      expect(snapshot[1]).toEqual(['a', 'b', 'c', 'd'])
      const exported = p.sequence()
      expect(exported).toHaveLength(2)
      expect(exported[0].every((word) => typeof word === 'number')).toBe(true)
      expect(
        new Projection<string>(3, JSON.parse(JSON.stringify(exported))).values()
      ).toEqual(p.values())
    })
  })
  // Remote inputs are validated; returned Splices use exclusive ends and current visible positions.
  describe('apply', () => {
    it('resolves queued children while parent buckets drain in shuffled order', () => {
      const ordered = new Projection<number>(1)
      const delayed = new Projection<number>(2)
      const parents: Insertion<number>[] = Array.from(
        { length: 128 },
        (_, i) => [[0, 0, 0, 100 + i, 0, 1], [i]]
      )
      // Distinct parent identities include colliding and zero placement hashes.
      parents.push(
        [[0, 0, 0, 5, 0x9e3779b9, 1], [128]],
        [[0, 0, 0, 6, 0, 1], [129]],
        [[0, 0, 0, 7, 0xac7babf1, 1], [130]],
        [[0, 0, 0, 8, 0x0e443238, 1], [131]]
      )
      const children: Insertion<number>[] = parents.map(([words], i) => [
        [words[3], words[4], 1, 1000 + i, 0, 1],
        [~i],
      ])
      try {
        ordered.apply(parents.flatMap((parent, i) => [parent, children[i]]))
        delayed.apply(children)
        expect(delayed.values()).toEqual([])
        for (let i = 0; i < parents.length; ++i)
          delayed.apply([parents[(i * 73) % parents.length]])
        expect(delayed.values()).toEqual(ordered.values())
        expect(delayed.sequence()).toEqual(ordered.sequence())
      } finally {
        ordered.destroy()
        delayed.destroy()
      }
    })

    it('returns insertion splices using visible positions', () => {
      const projection = new Projection<string>(2)
      const incoming = sequenceInsertions(seed())
      const result = projection.apply(incoming)
      expect(result).toEqual([[[0, 0, ['a', 'b', 'c']]]])
      expect(result?.[0][0][2]).toBe(incoming[0][1])
      expect(projection.values()).toEqual(['a', 'b', 'c'])
    })
    it('returns removal splices with an exclusive end and acknowledgement Gossip', () => {
      const projection = seeded()
      expect(projection.apply([[[100, 0, 1, 200, 0, 4294967295]]])).toEqual([
        [[1, 2]],
        [[1, 200, 1]],
      ])
      expect(projection.values()).toEqual(['a', 'c'])
    })
    it('preserves the Frame count in returned splices when Footage is omitted', () => {
      const projection = new Projection<string>(1)
      const result = projection.apply([[[0, 0, 0, 100, 0, 2]]])
      expect(result?.[0]).toEqual([[0, 0, new Array(2)]])
      expect(projection.length()).toBe(2)
      expect(projection.value(0)).toBeUndefined()
    })
    it('extends retained Footage with omitted suffix Frames', () => {
      const projection = new Projection<string>(1)
      let restored: Projection<string> | undefined
      try {
        projection.apply([
          [
            [0, 0, 0, 100, 0, 2],
            ['a', 'b'],
          ],
        ])
        expect(projection.apply([[[100, 0, 2, 100, 2, 2]]])).toEqual([
          [[2, 2, new Array(2)]],
        ])
        const expected = ['a', 'b', undefined, undefined]
        expect(projection.length()).toBe(4)
        expect(projection.values()).toEqual(expected)
        restored = new Projection<string>(2, projection.sequence())
        expect(restored.values()).toEqual(expected)
      } finally {
        restored?.destroy()
        projection.destroy()
      }
    })
    it('preserves missing Footage through extensions, partial removal and snapshot replay', () => {
      const projection = new Projection<string>(1)
      projection.apply([
        [[0, 0, 0, 100, 0, 3], ['a']],
        [[100, 0, 3, 200, 0, 2]],
        [
          [200, 0, 2, 300, 0, 2],
          ['x', 'y'],
        ],
      ])
      expect(projection.values(0, 2)).toEqual(['a', undefined, undefined])
      expect(projection.values()).toEqual([
        'a',
        undefined,
        undefined,
        undefined,
        undefined,
        'x',
        'y',
      ])
      projection.apply([[[200, 0, 2, 200, 2, 1]]])
      expect(projection.length()).toBe(8)
      projection.remove(3, 3)
      const expected = [
        'a',
        undefined,
        undefined,
        undefined,
        'x',
        'y',
        undefined,
      ]
      expect(projection.values()).toEqual(expected)
      const snapshot = projection.sequence()
      expect(snapshot[1]).toHaveLength(expected.length)
      const restored = new Projection<string>(2, snapshot)
      expect(restored.values()).toEqual(expected)
      restored.destroy()
      projection.destroy()
    })
    it('accepts empty batches, acknowledgements, and duplicate Insertions without visible changes', () => {
      const projection = seeded()
      for (const gossip of [[], [[2]], sequenceInsertions(seed())])
        expect(projection.apply(gossip)).toEqual([[]])
      expect(projection.values()).toEqual(['a', 'b', 'c'])
    })
    // Missing values are live Frames with distinct bindings, not released content-table slots.
    it('keeps omitted Footage isolated through masking, extensions and duplicate batches', () => {
      const p = new Projection<string>(1)
      const roots: Gossip<string> = [
        [[0, 0, 0, 100, 0, 2]],
        [[0, 0, 0, 200, 0, 2]],
      ]
      p.apply(roots)
      p.apply([[[200, 0, 0, 300, 0, 0xffffffff]]])
      p.apply([[[200, 0, 2, 200, 2, 1], ['Y']]])
      p.apply([[[100, 0, 2, 100, 2, 1], ['X']]])
      for (let i = 0; i < 32; ++i) expect(p.apply(roots)).toEqual([[]])
      const values = p.values()
      expect(values).toHaveLength(5)
      expect(values.filter((value) => value === undefined)).toHaveLength(3)
      expect(values.filter((value) => value === 'X')).toHaveLength(1)
      expect(values.filter((value) => value === 'Y')).toHaveLength(1)
      const restored = new Projection<string>(2, p.sequence())
      expect(restored.values()).toEqual(values)
      restored.destroy()
      p.destroy()
    })
    it('defers an Insertion until its parent arrives', () => {
      const projection = new Projection<string>(1)
      expect(projection.apply([[[100, 0, 1, 200, 0, 1], ['X']]])).toEqual([[]])
      expect(projection.values()).toEqual([])
      expect(projection.apply(sequenceInsertions(seed()))).toEqual([
        [
          [0, 0, ['a', 'b', 'c']],
          [1, 1, ['X']],
        ],
      ])
      expect(projection.values()).toEqual(['a', 'X', 'b', 'c'])
    })
    it.each(
      [
        undefined,
        null,
        {},
        'gossip',
        [[[0, 0, 0, 200, 0, 0], []]],
        [[1, 2]],
        [[1, NaN, 2]],
      ].map((input) => ({ input }))
    )('returns undefined for malformed input $input', ({ input }) => {
      const projection = seeded()
      expect(projection.apply(input)).toBeUndefined()
      expect(projection.values()).toEqual(['a', 'b', 'c'])
    })
    // Batch validation is not transactional: rejection must preserve the already integrated prefix.
    it('retains earlier valid entries when a later entry is invalid', () => {
      const projection = new Projection<string>(1)
      expect(
        projection.apply([...sequenceInsertions(seed()), null])
      ).toBeUndefined()
      expect(projection.values()).toEqual(['a', 'b', 'c'])
    })
  })
  // Local insertion returns canonical Gossip for the edit already materialized by its author.
  describe('insert', () => {
    it.each([
      [0, ['X', 'a', 'b', 'c']],
      [1, ['a', 'X', 'b', 'c']],
      [3, ['a', 'b', 'c', 'X']],
    ])(
      'inserts at boundary %i and returns replicable Gossip',
      (at, expected) => {
        const projection = seeded()
        const gossip = projection.insert(['X'], at)
        expect(projection.values()).toEqual(expected)
        expectGossip(gossip, expected)
      }
    )
    it('inserts into an empty projection and preserves returned value references', () => {
      const projection = new Projection<object>(1)
      const value = { text: 'a' }
      const footage = [value]
      const gossip = projection.insert(footage, 0)
      expect(gossip).toHaveLength(1)
      expect(gossip[0][1]).toBe(footage)
      expect(projection.value(0)).toBe(value)
      expect(projection.length()).toBe(1)
    })
  })
  // Visible Frame count must exclude reducing Insertions and masked original Frames.
  describe('length', () => {
    it('reports the visible size after insertion, removal, and replacement', () => {
      const projection = seeded()
      expect(projection.length()).toBe(3)
      projection.insert(['d', 'e'], 3)
      expect(projection.length()).toBe(5)
      projection.remove(3, 4)
      expect(projection.length()).toBe(3)
      projection.replace(['X', 'Y'], 1, 1)
      expect(projection.length()).toBe(4)
    })
  })
  // Snapshot replay must preserve local history and deduplicate already known canonical identities.
  describe('merge', () => {
    it('accepts acknowledgement frontiers in an exported Sequence', () => {
      const source = seeded()
      source.remove(1, 1)
      const snapshot = source.sequence()
      expect(sequenceFrontiers(snapshot).length).toBeGreaterThan(0)
      const receiver = new Projection<string>(2)
      expect(receiver.merge(snapshot)).toBeDefined()
      expect(receiver.values()).toEqual(['a', 'c'])
    })
    it('merges a Sequence and returns its visible changes', () => {
      const projection = new Projection<string>(2)
      expect(projection.merge(seed())).toEqual([[[0, 0, ['a', 'b', 'c']]]])
      expect(projection.values()).toEqual(['a', 'b', 'c'])
      expect(projection.merge(seed())).toEqual([[]])
      expect(projection.values()).toEqual(['a', 'b', 'c'])
    })
    it.each(
      [
        undefined,
        null,
        {},
        [],
        [[], [], []],
        [[1, 0, 0, 0, 100, 0], []],
        [null, []],
        [[], {}],
        [[null], sequenceInsertions(seed())],
        [[[1, 2]], sequenceInsertions(seed())],
      ].map((input) => ({ input }))
    )(
      'rejects malformed input $input before applying any part of it',
      ({ input }) => {
        const projection = new Projection<string>(1)
        expect(projection.merge(input)).toBeUndefined()
        expect(projection.values()).toEqual([])
      }
    )
  })
  // Public removal ends inclusively; replay reports its exclusive-end consumer mutation.
  describe('remove', () => {
    it('removes an inclusive range and returns replicable Gossip', () => {
      const projection = seeded()
      const gossip = projection.remove(0, 1)
      expect(projection.values()).toEqual(['c'])
      expectGossip(gossip, ['c'])
    })
    it('defaults the end to the last visible position', () => {
      const projection = seeded()
      const gossip = projection.remove(1)
      expect(projection.values()).toEqual(['a'])
      expectGossip(gossip, ['a'])
    })
    it('defaults to removing the entire projection, including an empty one', () => {
      const projection = seeded()
      const gossip = projection.remove()
      expect(projection.values()).toEqual([])
      expectGossip(gossip, [])
      expect(projection.remove()).toEqual(expect.any(Array))
      expect(projection.length()).toBe(0)
    })
  })
  // Replacement Gossip preserves removal-before-insertion order against the resulting boundary.
  describe('replace', () => {
    it('replaces an inclusive range and returns removal/insertion Gossip', () => {
      const projection = seeded()
      const gossip = projection.replace(['X', 'Y'], 1, 1)
      expect(projection.values()).toEqual(['a', 'X', 'Y', 'c'])
      expectGossip(gossip, ['a', 'X', 'Y', 'c'])
    })
    it('uses an empty replacement as removal only', () => {
      const projection = seeded()
      const gossip = projection.replace([], 1, 1)
      expect(projection.values()).toEqual(['a', 'c'])
      expectGossip(gossip, ['a', 'c'])
    })
    it('defaults to replacing the whole projection', () => {
      const projection = seeded()
      const gossip = projection.replace(['X'])
      expect(projection.values()).toEqual(['X'])
      expectGossip(gossip, ['X'])
    })
    it('can initialize an empty projection', () => {
      const projection = new Projection<string>(1)
      expect(projection.replace(['X'])).toEqual(expect.any(Array))
      expect(projection.values()).toEqual(['X'])
    })
  })
  // Retirement changes acknowledgement membership, never authored content ownership.
  describe('retire', () => {
    it('preserves remaining frontiers after shuffled Actor retirement', () => {
      const projection = new Projection<number>(90)
      const session = 999,
        maximum = 0xffffffff
      const claims = Array.from({ length: 128 }, (_, i) => [
        i === 127 ? maximum : i,
        session,
        maximum - i,
      ])
      try {
        projection.apply(claims)
        for (let i = 0; i < claims.length; ++i) {
          const at = (i * 73) % claims.length
          if (at === 0 || at === 127) continue
          projection.retire(claims[at][0])
          projection.apply([claims[at]])
        }
        expect(sequenceFrontiers(projection.sequence())).toEqual([
          claims[0],
          claims[127],
        ])
      } finally {
        projection.destroy()
      }
    })

    it('retains frontier ownership and admission order across retirements', () => {
      const projection = new Projection<string>(90)
      const session = 0x80000000
      const maximum = 0xffffffff
      try {
        projection.apply([
          [maximum, session, maximum],
          [0, session, maximum - 1],
          [42, session, maximum - 2],
        ])
        projection.retire(0)
        projection.apply([[7, session, 7]])
        expect(sequenceFrontiers(projection.sequence())).toEqual([
          [maximum, session, maximum],
          [42, session, maximum - 2],
          [7, session, 7],
        ])
        projection.retire(maximum)
        projection.apply([
          [7, session, 6],
          [maximum, session, 6],
        ])
        const snapshot = projection.sequence()
        expect(sequenceFrontiers(snapshot)).toEqual([
          [42, session, maximum - 2],
          [7, session, 6],
        ])
        const restored = new Projection<string>(
          91,
          projection.sequence(false, true)
        )
        try {
          expect(restored.sequence()).toEqual(snapshot)
        } finally {
          restored.destroy()
        }
        projection.retire(42)
        projection.retire(7)
        projection.apply([[8, session, 0]])
        expect(sequenceFrontiers(projection.sequence())).toEqual([[8]])
      } finally {
        projection.destroy()
      }
    })

    it('excludes a retired actor from compaction requirements and future acknowledgements', () => {
      const projection = seeded()
      projection.apply([[2]])
      projection.remove(1, 1)
      expect(
        sequenceInsertions(projection.sequence()).some(
          (entry) => (entry[0][5] | 0) < 0
        )
      ).toBe(true)
      expect(projection.retire(2)).toBeUndefined()
      projection.apply([[2]])
      const sequence = projection.sequence()
      expect(
        sequenceFrontiers(sequence).some((frontier) => frontier[0] === 2)
      ).toBe(false)
      expect(
        sequenceInsertions(sequence).every((entry) => (entry[0][5] | 0) > 0)
      ).toBe(true)
      expect(new Projection<string>(3, sequence).values()).toEqual(['a', 'c'])
      expect(projection.values()).toEqual(['a', 'c'])
    })
  })
  // Snapshot isolation, full uint32 coordinates and acknowledgement-gated history retention are separate contracts.
  describe('sequence', () => {
    it.each([false, true])(
      'preserves large coordinates, masks and future replay in compact snapshots with compaction %s',
      (compact) => {
        // Full uint32 Sessions and starts must survive every supported snapshot representation.
        const session = 0xfffffffe
        const first = 0x80000000
        const source = new Projection<number>(
          0xf0000000,
          makeSequence(
            [],
            Array.from({ length: 128 }, (_, index): Insertion<number> => [
              index === 0
                ? [0, 0, 0, session, first, 1]
                : [
                    session,
                    first + (index - 1) * 2,
                    1,
                    session,
                    first + index * 2,
                    1,
                  ],
              [index],
            ])
          )
        )
        // An active Actor with no removal claim blocks compaction while numeric layout still packs.
        if (!compact) source.apply([[3]])
        source.remove(32, 33)
        const snapshot = source.sequence()
        expect(snapshot[0][0]).toBe(0)
        expect(snapshot[0][1]).toBeGreaterThan(2)
        expect(snapshot[0].every((word) => word === word >>> 0)).toBe(true)
        expect(
          sequenceInsertions(snapshot).some((entry) => (entry[0][5] | 0) < 0)
        ).toBe(!compact)
        const retained = structuredClone(snapshot)
        const future = source.insert([999], 64)
        expect(snapshot).toEqual(retained)
        for (const restored of [
          snapshot,
          JSON.parse(JSON.stringify(snapshot)),
          [new Uint32Array(snapshot[0]), snapshot[1]],
        ]) {
          const receiver = new Projection<number>(2, restored)
          expect(receiver.apply(future)).toBeDefined()
          expect(receiver.values()).toEqual(source.values())
          expect(receiver.merge(restored)).toBeDefined()
          expect(receiver.values()).toEqual(source.values())
          receiver.destroy()
        }
        source.destroy()
      }
    )
    it('reads legacy compact numeric snapshots with full uint32 coordinates', () => {
      const projection = new Projection<string>(2, [
        [0, 5, 1, 1, 7, 23, 65534, 65535, 0, 0, 0x3fffffff, 0, 32768, 0],
        ['legacy'],
      ])
      try {
        expect(sequenceInsertions(projection.sequence())).toEqual([
          [[0, 0, 0, 0xfffffffe, 0x80000000, 1], ['legacy']],
        ])
        expect(
          projection.apply([[[0xfffffffe, 0x80000000, 1, 11, 0, 1], ['next']]])
        ).toBeDefined()
        expect(projection.values()).toEqual(['legacy', 'next'])
      } finally {
        projection.destroy()
      }
    })
    it('reads current caller-owned Footage on every snapshot', () => {
      const p = new Projection<string>(1)
      const values = ['a']
      p.insert(values, 0)
      const previous = p.sequence()
      values[0] = 'b'
      expect(previous[1]).toEqual(['a'])
      expect(p.sequence()[1]).toEqual(['b'])
    })
    it.each([false, true])(
      'preserves full and shortened snapshots through later edits (binary: %s)',
      (binary) => {
        const p = new Projection<number>(1)
        p.insert([0, 1, 2, 3], 0)
        p.insert([4], 4)
        const whole = p.sequence(false, binary)
        p.remove(4, 4)
        const shortened = p.sequence(false, binary)
        expect(p.sequence(false, binary)).toEqual(shortened)
        p.remove(0, 0)
        p.insert([5], 3)
        expect(p.values()).toEqual([1, 2, 3, 5])
        expect(whole[1]).toEqual([0, 1, 2, 3, 4])
        expect(shortened[1]).toEqual([0, 1, 2, 3])
        p.destroy()
      }
    )
    it.each([false, true])(
      'preserves a shortened snapshot when trailing Footage was omitted (binary: %s)',
      (binary) => {
        const original = new Projection<number>(1)
        original.insert([0, 1, 2, 3], 0)
        const p = new Projection<number>(2, [
          original.sequence(false, binary)[0],
          [0, 1, 2],
        ])
        original.destroy()
        p.retire(1)
        p.remove(3, 3)
        const snapshot = p.sequence(false, binary)
        p.remove(0, 0)
        expect(snapshot[1]).toEqual([0, 1, 2])
        expect(p.values()).toEqual([1, 2])
        p.destroy()
      }
    )
    it('exports an empty Sequence', () => {
      expect(new Projection<string>(1).sequence()).toEqual([[], []])
    })
    it('exports reconstructible state without changing the live projection', () => {
      const projection = seeded()
      projection.remove(1, 1)
      const sequence = projection.sequence()
      expect(
        sequenceInsertions(sequence).every((entry) => (entry[0][5] | 0) > 0)
      ).toBe(true)
      expect(new Projection<string>(2, sequence).values()).toEqual(['a', 'c'])
      expect(projection.values()).toEqual(['a', 'c'])
      projection.insert(['X'], 1)
      expect(projection.values()).toEqual(['a', 'X', 'c'])
    })
    it('retains a removal Session until active actors acknowledge the same complete frontier', () => {
      const author = seeded()
      const receiver = new Projection<string>(2, seed())
      author.apply([[receiver.actorID]])
      const first = author.remove(0, 0)
      const acknowledged = receiver.apply(first)!
      author.apply(acknowledged[1])
      const second = author.remove(0, 0)
      const retained = author.sequence()
      expect(
        sequenceInsertions(retained).filter((entry) => (entry[0][5] | 0) < 0)
      ).toHaveLength(2)
      expect(new Projection<string>(3, retained).values()).toEqual(['c'])
      author.apply(receiver.apply(second)![1])
      expect(
        sequenceInsertions(author.sequence()).every(
          (entry) => (entry[0][5] | 0) > 0
        )
      ).toBe(true)
      expect(author.values()).toEqual(['c'])
    })
  })
  // Undefined is valid Footage; it must not reduce visible length or confuse binding ownership.
  describe('value', () => {
    it('resolves cached positions across the full uint32 visible extent', () => {
      const maximum = 0x7fffffff
      const projection = new Projection<string>(1, [
        [
          1,
          0,
          0,
          0,
          100,
          0,
          maximum,
          100,
          0,
          maximum,
          200,
          0,
          maximum,
          200,
          0,
          maximum,
          300,
          0,
          1,
        ],
        ['a'],
      ])
      try {
        expect(projection.length()).toBe(0xffffffff)
        expect(projection.value(0xfffffffe)).toBeUndefined()
        expect(projection.value(0)).toBe('a')
        expect(projection.value(maximum)).toBeUndefined()
        expect(projection.value(0)).toBe('a')
      } finally {
        projection.destroy()
      }
    })

    it('returns undefined when no visible Frame exists at the requested position', () => {
      const projection = new Projection<string>(1)
      expect(projection.value(0)).toBeUndefined()
      projection.insert(['a'], 0)
      expect(projection.value(projection.length())).toBeUndefined()
      projection.destroy()
    })
    it.each([0, 1, 2])('reads visible position %i', (at) => {
      expect(seeded().value(at)).toBe(['a', 'b', 'c'][at])
    })
    it('preserves undefined as a valid inserted value', () => {
      const projection = new Projection<string | undefined>(1)
      projection.insert(['a', undefined, 'c'], 0)
      expect(projection.value(1)).toBeUndefined()
      expect(projection.length()).toBe(3)
    })
  })
  // Recycled native handles must never reconnect a destroyed wrapper to another instance's history.
  describe('destroy', () => {
    it('releases the instance, rejects further calls synchronously, and permits repeated destruction', () => {
      const projection = seeded()
      expect(projection.destroy()).toBeUndefined()
      for (const call of [
        () => projection.length(),
        () => projection.value(0),
        () => projection.values(),
        () => projection.insert(['x'], 0),
        () => projection.remove(),
        () => projection.replace(['x']),
        () => projection.apply([]),
        () => projection.merge(seed()),
        () => projection.sequence(),
        () => projection.retire(2),
      ]) {
        expect(call).toThrow(SequencerError)
        expect(call).toThrowError(
          expect.objectContaining({
            name: 'SequencerError',
            code: 'PROJECTION_DESTROYED',
            message:
              '{@sovereignbase/sequencer} Projection has been destroyed.',
          })
        )
      }
      expect(projection.destroy()).toBeUndefined()
    })
    it('keeps other instances valid when a native handle is reused', () => {
      const removed = seeded()
      const survivor = seeded()
      removed.destroy()
      const replacement = new Projection<string>(3)
      replacement.insert(['X'], 0)
      expect(survivor.values()).toEqual(['a', 'b', 'c'])
      expect(replacement.values()).toEqual(['X'])
      expect(() => removed.insert(['Y'], 0)).toThrow(
        'Projection has been destroyed'
      )
      replacement.destroy()
      survivor.destroy()
    })
  })
  // Inclusive ranges return new arrays while preserving identities of application values.
  describe('values', () => {
    it('reads sparse Footage beyond the signed index boundary', () => {
      const footage = new Array<string>(0x80000001)
      footage[0x7fffffff] = 'a'
      footage[0x80000000] = 'b'
      const projection = new Projection<string>(1, [
        [1, 0, 0, 0, 100, 0, 0x7fffffff, 100, 0, 0x7fffffff, 200, 0, 2],
        footage,
      ])
      try {
        expect(projection.length()).toBe(0x80000001)
        expect(projection.values(0x7fffffff, 0x80000000)).toEqual(['a', 'b'])
        expect(projection.values(0x80000000, 0x80000000)).toEqual(['b'])
      } finally {
        projection.destroy()
      }
    })

    it('returns all values by default and an inclusive range when supplied', () => {
      const projection = seeded()
      expect(projection.values()).toEqual(['a', 'b', 'c'])
      expect(projection.values(1)).toEqual(['b', 'c'])
      expect(projection.values(0, 1)).toEqual(['a', 'b'])
      expect(projection.values(1, 1)).toEqual(['b'])
    })
    it('returns an empty array for an empty projection or inverted range', () => {
      expect(new Projection<string>(1).values()).toEqual([])
      expect(seeded().values(2, 1)).toEqual([])
    })
    it('returns a new array without cloning its values', () => {
      const projection = new Projection<object>(1)
      const value = { text: 'a' }
      const footage = [value]
      projection.insert(footage, 0)
      const values = projection.values()
      expect(values).not.toBe(footage)
      expect(values).not.toBe(projection.values())
      expect(values[0]).toBe(value)
      values.length = 0
      expect(projection.values()).toEqual([value])
    })
  })
})
