import { describe, expect, it } from 'vitest'
import * as fc from 'fast-check'
import { sequenceMetadata } from '../../../../../benchmark/.shared/sequence.ts'
import { Projection, type Mode } from '../../../../../src/typescript/class.ts'
import {
  emptySequence,
  observe,
  publish,
} from '../../../../.helpers/replica.ts'
import {
  sequenceInsertions,
  sequenceFrontiers,
  makeSequence,
  type CoordinateInsertion,
} from '../../../../.shared/sequence.ts'

describe('acknowledgement-free compaction', () => {
  it.each(['tuple', 'map'] as const)(
    'retains a pending %s removal without inventing its positive target',
    (mode) => {
      const peers = registers(mode, ['a', 'b', 'c', 'd'])
      const offline = new Projection({
        mode,
        authorID: 3,
        trustedSequence: peers.left.sequence(),
      })
      peers.left.merge(offline.sequence())
      peers.right.merge(offline.sequence())
      offline.destroy()
      let restored: Register | undefined
      try {
        const key = mode === 'tuple' ? 7 : 'unseen'
        const future = capture(peers.right, () =>
          peers.right.insert({
            value: mode === 'tuple' ? ['hidden'] : 'hidden',
            at: key,
          })
        )
        const pending = capture(peers.right, () =>
          peers.right.remove({
            start: key,
            end: mode === 'tuple' ? 8 : undefined,
          })
        )
        peers.left.apply(pending)
        peers.left.remove({
          start: mode === 'tuple' ? 0 : 'key:0',
          end: mode === 'tuple' ? 1 : undefined,
        })
        const snapshot = peers.left.sequence()
        restored = new Projection({
          mode,
          authorID: 1,
          trustedSequence: snapshot,
        })
        expect(restored.length).toBe(mode === 'tuple' ? 4 : 3)
        expect(
          mode === 'map'
            ? new Map(
                restored.footage({ withAttachments: true }) as [
                  string,
                  string,
                ][]
              )
            : restored.footage()
        ).toEqual(
          mode === 'map'
            ? new Map([
                ['key:1', 'b'],
                ['key:2', 'c'],
                ['key:3', 'd'],
              ])
            : [undefined, 'b', 'c', 'd']
        )
        restored.apply(future)
        expect(
          mode === 'map'
            ? new Map(
                restored.footage({ withAttachments: true }) as [
                  string,
                  string,
                ][]
              )
            : restored.footage()
        ).toEqual(
          mode === 'map'
            ? new Map([
                ['key:1', 'b'],
                ['key:2', 'c'],
                ['key:3', 'd'],
              ])
            : [
                undefined,
                'b',
                'c',
                'd',
                undefined,
                undefined,
                undefined,
                undefined,
              ]
        )
      } finally {
        restored?.destroy()
        peers.left.destroy()
        peers.right.destroy()
      }
    }
  )
  describe.each(['list', 'text'] as const)('%s sequence tombstones', (mode) => {
    it.each([false, true])(
      'omits a deleted chain with tail anchors %s',
      (tail) => {
        const { left, right, initial } = sequencePeers(
          mode,
          [3, 1, 7, 2].map((length, at) => ({
            at: tail ? Number.MAX_SAFE_INTEGER : 0,
            value: String(at).repeat(length),
          }))
        )
        let restored: Projection<typeof mode, string, string> | undefined
        try {
          const delayed = capture(right, () =>
            right.insert({
              value: mode === 'text' ? 'X' : ['X'],
              at: 2,
              attachment: 'new',
            })
          )
          const removal = capture(left, () => left.remove())
          const snapshot = left.sequence()
          expect(sequenceMetadata(snapshot[1]).encodedRecords).toBe(4)
          expect(snapshot[2]).toEqual(mode === 'text' ? '' : [])
          restored = new Projection({
            mode,
            authorID: 1,
            trustedSequence: snapshot,
            attachments: { inheritance: false },
          })
          restored.apply(delayed)
          for (const packet of initial) restored.apply(packet)
          const acknowledged = capture(right, () => right.apply(removal))
          expect(restored.footage()).toEqual(mode === 'text' ? 'X' : ['X'])
          expect(right.footage()).toEqual(restored.footage())
          restored.apply(acknowledged)
          expect(
            sequenceMetadata(restored.sequence()[1]).insertions.every(
              (c) => c[5] > 0
            )
          ).toBe(true)
        } finally {
          restored?.destroy()
          left.destroy()
          right.destroy()
        }
      }
    )

    it('preserves random branching anchors through deletion and repeated snapshots', () => {
      return fc.assert(
        fc.property(
          fc.array(
            fc.record({
              at: fc.nat(),
              value: fc.string({ minLength: 1, maxLength: 4 }),
            }),
            { minLength: 2, maxLength: 30 }
          ),
          (edits) => {
            const peers = sequencePeers(mode, edits)
            let restored: Projection<typeof mode, string, string> | undefined
            try {
              const at = Math.floor(peers.right.length / 2)
              const delayed = capture(peers.right, () =>
                peers.right.insert({
                  value: mode === 'text' ? 'X' : ['X'],
                  at,
                  attachment: 'survivor',
                })
              )
              const removal = capture(peers.left, () => peers.left.remove())
              let snapshot = peers.left.sequence()
              for (let repeat = 0; repeat < 3; ++repeat) {
                restored?.destroy()
                restored = new Projection({
                  mode,
                  authorID: 1,
                  trustedSequence: structuredClone(snapshot),
                  attachments: { inheritance: false },
                })
                snapshot = restored.sequence()
              }
              restored!.apply(delayed)
              for (const packet of peers.initial.slice().reverse())
                restored!.apply(packet)
              peers.right.apply(removal)
              expect(restored!.footage()).toEqual(mode === 'text' ? 'X' : ['X'])
              expect(peers.right.footage()).toEqual(restored!.footage())
            } finally {
              restored?.destroy()
              peers.left.destroy()
              peers.right.destroy()
            }
          }
        ),
        { numRuns: 100 }
      )
    })
  })
  describe.each(['tuple', 'map', 'value'] as const)('%s tombstones', (mode) => {
    it('merges compacted history without counting implicit roots as Footage', () => {
      const peers = registers(
        mode,
        mode === 'value' ? ['original'] : ['a', 'b', 'c']
      )
      const target: Register = new Projection({
        mode,
        authorID: 3,
        trustedSequence: peers.seed,
      })
      const violations: unknown[] = []
      target.addEventListener('violation', (event) =>
        violations.push(event.detail)
      )
      try {
        peers.left.replace({
          value: mode === 'tuple' ? ['latest'] : 'latest',
          start: mode === 'map' ? 'key:0' : mode === 'tuple' ? 0 : undefined,
          end: mode === 'tuple' ? 1 : undefined,
        })
        target.merge(peers.left.sequence())
        expect(violations).toEqual([])
        expect(
          mode === 'map'
            ? new Map(
                target.footage({ withAttachments: true }) as [string, string][]
              )
            : target.footage()
        ).toEqual(
          mode === 'map'
            ? new Map([
                ['key:0', 'latest'],
                ['key:1', 'b'],
                ['key:2', 'c'],
              ])
            : mode === 'tuple'
              ? ['latest', 'b', 'c']
              : 'latest'
        )
      } finally {
        target.destroy()
        peers.left.destroy()
        peers.right.destroy()
      }
    })
    it('reconstructs removed identities without positive Cues or Footage', () => {
      const { left, right, initial } = registers(mode, ['original'])
      let restored: Register | undefined
      try {
        const delayed = capture(right, () =>
          right.replace({
            value: mode === 'tuple' ? ['concurrent'] : 'concurrent',
            start: mode === 'map' ? 'key:0' : mode === 'tuple' ? 0 : undefined,
          })
        )
        const removal = capture(left, () => left.remove())
        const snapshot = left.sequence()
        expect(snapshot[2]).toEqual(mode === 'value' ? undefined : [])
        expect(sequenceMetadata(snapshot[1]).encodedRecords).toBe(1)
        expect(
          sequenceMetadata(snapshot[1]).insertions.filter((c) => c[5] > 0)
        ).toHaveLength(1)
        restored = new Projection({
          mode,
          authorID: 1,
          trustedSequence: snapshot,
        })
        restored.apply(initial)
        restored.apply(delayed)
        restored.apply(delayed)
        const acknowledged = capture(right, () => right.apply(removal))
        expect(registerView(restored)).toEqual(
          mode === 'tuple'
            ? ['concurrent']
            : mode === 'map'
              ? [['key:0', 'concurrent']]
              : 'concurrent'
        )
        expect(registerView(right)).toEqual(registerView(restored))
        restored.apply(acknowledged)
        expect(
          sequenceMetadata(restored.sequence()[1]).insertions.every(
            (c) => c[5] > 0
          )
        ).toBe(true)
      } finally {
        restored?.destroy()
        left.destroy()
        right.destroy()
      }
    })

    it('converges random offline replacements after repeated tombstone snapshots', () => {
      return fc.assert(
        fc.property(
          fc.uniqueArray(fc.integer({ min: 0, max: 0xffffffff }), {
            minLength: 2,
            maxLength: 2,
          }),
          fc.array(fc.string(), { minLength: 1, maxLength: 12 }),
          (authors, values) => {
            const peers = registers(mode, ['original'], authors)
            let restored: Register | undefined
            try {
              const packets = values.map((value) =>
                capture(peers.right, () =>
                  peers.right.replace({
                    value: mode === 'tuple' ? [value] : value,
                    start:
                      mode === 'map'
                        ? 'key:0'
                        : mode === 'tuple'
                          ? 0
                          : undefined,
                  })
                )
              )
              const removal = capture(peers.left, () => peers.left.remove())
              let snapshot = peers.left.sequence()
              for (let restart = 0; restart < 3; ++restart) {
                restored?.destroy()
                restored = new Projection({
                  mode,
                  authorID: authors[0],
                  trustedSequence: structuredClone(snapshot),
                })
                snapshot = restored.sequence()
                expect(snapshot[2]).toEqual(mode === 'value' ? undefined : [])
              }
              for (const packet of packets.slice().reverse())
                restored!.apply(packet)
              for (const packet of packets) restored!.apply(packet)
              restored!.apply(peers.initial)
              peers.right.apply(removal)
              expect(registerView(restored!)).toEqual(
                mode === 'tuple'
                  ? [values.at(-1)]
                  : mode === 'map'
                    ? [['key:0', values.at(-1)]]
                    : values.at(-1)
              )
              expect(registerView(peers.right)).toEqual(registerView(restored!))
            } finally {
              restored?.destroy()
              peers.left.destroy()
              peers.right.destroy()
            }
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  it.each(['tuple', 'map'] as const)(
    'preserves %s values around an omitted candidate',
    (mode) => {
      const peers = registers(mode, ['first', 'removed', 'last'])
      let restored: Register | undefined
      try {
        const key = mode === 'map' ? 'key:1' : 1
        const delayed = capture(peers.right, () =>
          peers.right.replace({
            value: mode === 'tuple' ? ['concurrent'] : 'concurrent',
            start: key,
            end: mode === 'tuple' ? 2 : undefined,
          })
        )
        const removal = capture(peers.left, () =>
          peers.left.remove({
            start: key,
            end: mode === 'tuple' ? 2 : undefined,
          })
        )
        restored = new Projection({
          mode,
          authorID: 1,
          trustedSequence: peers.left.sequence(),
        })
        expect(
          mode === 'map'
            ? new Map(
                restored.footage({ withAttachments: true }) as [
                  string,
                  string,
                ][]
              )
            : restored.footage()
        ).toEqual(
          mode === 'map'
            ? new Map([
                ['key:0', 'first'],
                ['key:2', 'last'],
              ])
            : ['first', undefined, 'last']
        )
        restored.apply(delayed)
        peers.right.apply(removal)
        const expected =
          mode === 'map'
            ? new Map([
                ['key:0', 'first'],
                ['key:1', 'concurrent'],
                ['key:2', 'last'],
              ])
            : ['first', 'concurrent', 'last']
        expect(
          mode === 'map'
            ? new Map(
                restored.footage({ withAttachments: true }) as [
                  string,
                  string,
                ][]
              )
            : restored.footage()
        ).toEqual(expected)
        expect(
          mode === 'map'
            ? new Map(
                peers.right.footage({ withAttachments: true }) as [
                  string,
                  string,
                ][]
              )
            : peers.right.footage()
        ).toEqual(expected)
      } finally {
        restored?.destroy()
        peers.left.destroy()
        peers.right.destroy()
      }
    }
  )
  it.each([false, true])(
    'retains surviving attachments with inheritance %s',
    (inheritance) => {
      const left = new Projection<'text', string, string>({
        mode: 'text',
        authorID: 1,
        attachments: { inheritance },
      })
      left.insert({ value: 'LR', at: 0 })
      const right = new Projection<'text', string, string>({
        mode: 'text',
        authorID: 2,
        trustedSequence: left.sequence(),
        attachments: { inheritance },
      })
      left.merge(right.sequence())
      const authored: unknown[] = [],
        delayed: unknown[] = []
      left.addEventListener('gossip', (event) => authored.push(event.detail))
      right.addEventListener('gossip', (event) => delayed.push(event.detail))
      let restored: Projection<'text', string, string> | undefined
      try {
        left.insert({ value: 'ab', at: 1, attachment: 'deleted' })
        right.apply(authored.at(-1))
        right.insert({ value: 'X', at: 2, attachment: 'surviving' })
        left.remove({ start: 1, end: 3 })
        const snapshot = left.sequence()
        expect(snapshot[2]).toBe('LR')
        expect(snapshot[3]).toBeUndefined()
        restored = new Projection({
          mode: 'text',
          authorID: 1,
          trustedSequence: snapshot,
        })
        restored.apply(delayed.at(-1))
        right.apply(authored.at(-1))
        expect(restored.footage({ withAttachments: true })).toEqual([
          ['L'],
          ['X', 'surviving'],
          ['R'],
        ])
        expect(right.footage({ withAttachments: true })).toEqual([
          ['L'],
          ['X', 'surviving'],
          ['R'],
        ])
      } finally {
        restored?.destroy()
        left.destroy()
        right.destroy()
      }
    }
  )

  it.each([
    'invalid-mask-length',
    'overflowed-mask-range',
    'mixed-mask-targets',
    'negative-omission-bit',
    'invalid-parent-reference',
    'invalid-parent-kind',
    'self-parent-reference',
    'chain-clock-gap',
    'mixed-chain-sessions',
    'uncovered-implicit-root',
    'uncovered-omitted-root',
  ] as const)('rejects %s without changing state', (malformed) => {
    const owner = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    try {
      owner.insert({ value: ['safe'], at: 0 })
      const input = invalidSnapshot(malformed)
      expect(observe(owner, () => owner.merge(input)).violations).toEqual([
        input,
      ])
      expect(owner.footage()).toEqual(['safe'])
    } finally {
      owner.destroy()
    }
  })

  it('retains the original parent of a removed interior Insertion', () => {
    const peers = partition(['left', 'right'])
    let restored: Projection<'list', string> | undefined
    try {
      peers.right.apply(
        publish(peers.left, () =>
          peers.left.insert({ value: ['a', 'b'], at: 1 })
        )
      )
      const delayed = publish(peers.right, () =>
        peers.right.insert({ value: ['X'], at: 2 })
      )
      const removal = publish(peers.left, () =>
        peers.left.remove({ start: 1, end: 3 })
      )
      const snapshot = peers.left.sequence()
      expect(snapshot[2]).toEqual(['left', 'right'])
      restored = new Projection({
        mode: 'list',
        authorID: 1,
        trustedSequence: snapshot,
      })
      expect(restored.footage()).toEqual(['left', 'right'])
      expect(
        observe(restored, () => restored!.apply(delayed)).violations
      ).toEqual([])
      peers.right.apply(removal)
      expect(restored.footage()).toEqual(['left', 'X', 'right'])
      expect(peers.right.footage()).toEqual(['left', 'X', 'right'])
      expect(
        observe(peers.left, () => peers.left.merge(snapshot)).violations
      ).toEqual([])
    } finally {
      restored?.destroy()
      peers.left.destroy()
      peers.right.destroy()
    }
  })

  it.each([0, 3, 6])('retains delayed UTF-16 text at boundary %i', (at) => {
    const left = new Projection<'text', string>({ mode: 'text', authorID: 1 })
    left.insert({ value: 'ab😀cd', at: 0 })
    const right = new Projection<'text', string>({
      mode: 'text',
      authorID: 2,
      trustedSequence: left.sequence(),
    })
    left.merge(right.sequence())
    let restored: Projection<'text', string> | undefined
    try {
      const delayed = publish(right, () => right.insert({ value: 'X', at }))
      const removal = publish(left, () => left.remove())
      const snapshot = left.sequence()
      expect(snapshot[2]).toBe('')
      restored = new Projection({
        mode: 'text',
        authorID: 1,
        trustedSequence: snapshot,
      })
      expect(
        observe(restored, () => restored!.apply(delayed)).violations
      ).toEqual([])
      right.apply(removal)
      expect(restored.footage()).toBe('X')
      expect(right.footage()).toBe('X')
    } finally {
      restored?.destroy()
      left.destroy()
      right.destroy()
    }
  })

  it.each([0, 3, 6])(
    'retains a delayed insertion at boundary %i of deleted content',
    (at) => {
      const peers = partition(['a', 'b', 'c', 'd', 'e', 'f'])
      let restored: Projection<'list', string> | undefined
      try {
        const delayed = publish(peers.right, () =>
          peers.right.insert({ value: ['X'], at })
        )
        const removal = publish(peers.left, () => peers.left.remove())
        const snapshot = peers.left.sequence()
        expect(snapshot[2]).toEqual([])
        expect(sequenceInsertions(snapshot).some(([c]) => (c[5] | 0) < 0)).toBe(
          true
        )
        expect(
          sequenceFrontiers(snapshot)
            .map((row) => row[0])
            .sort()
        ).toEqual([1, 2])
        restored = new Projection({
          mode: 'list',
          authorID: 1,
          trustedSequence: structuredClone(snapshot),
        })
        expect(restored.footage()).toEqual([])
        restored.apply(delayed)
        restored.apply(delayed)
        restored.apply(peers.initial)
        peers.right.apply(removal)
        expect(restored.footage()).toEqual(['X'])
        expect(peers.right.footage()).toEqual(['X'])
        expect(
          observe(restored, () => restored!.merge(snapshot)).violations
        ).toEqual([])
        expect(restored.footage()).toEqual(['X'])
      } finally {
        restored?.destroy()
        peers.left.destroy()
        peers.right.destroy()
      }
    }
  )

  it('omits a fully removed root covered by several separate removals', () => {
    const peers = partition(['a', 'b', 'c', 'd'])
    let restored: Projection<'list', string> | undefined
    try {
      const delayed = publish(peers.right, () =>
        peers.right.insert({ value: ['X'], at: 2 })
      )
      const first = publish(peers.left, () =>
        peers.left.remove({ start: 1, end: 3 })
      )
      const second = publish(peers.left, () => peers.left.remove())
      const snapshot = peers.left.sequence()
      expect(snapshot[2]).toEqual([])
      expect(
        sequenceInsertions(snapshot).filter(([c]) => (c[5] | 0) < 0)
      ).toHaveLength(3)
      restored = new Projection({
        mode: 'list',
        authorID: 1,
        trustedSequence: snapshot,
      })
      restored.apply(delayed)
      peers.right.apply(second)
      peers.right.apply(first)
      expect(restored.footage()).toEqual(['X'])
      expect(peers.right.footage()).toEqual(['X'])
    } finally {
      restored?.destroy()
      peers.left.destroy()
      peers.right.destroy()
    }
  })

  it('merges omitted content into a live peer without removing its concurrent insertion', () => {
    const peers = partition(['a', 'b', 'c'])
    let restored: Projection<'list', string> | undefined
    try {
      peers.right.insert({ value: ['X'], at: 1 })
      peers.left.remove()
      const snapshot = peers.left.sequence()
      expect(
        observe(peers.right, () => peers.right.merge(snapshot)).violations
      ).toEqual([])
      expect(peers.right.footage()).toEqual(['X'])
      restored = new Projection({
        mode: 'list',
        authorID: 1,
        trustedSequence: snapshot,
      })
      expect(
        observe(restored, () => restored!.merge(peers.right.sequence()))
          .violations
      ).toEqual([])
      expect(restored.footage()).toEqual(['X'])
    } finally {
      restored?.destroy()
      peers.left.destroy()
      peers.right.destroy()
    }
  })

  it.each(['gossip', 'snapshot'] as const)(
    'restores an omitted root before receiving its longer %s',
    (delivery) => {
      const peers = partition(['a', 'b'])
      let restored: Projection<'list', string> | undefined
      try {
        const removal = publish(peers.right, () => peers.right.remove())
        const snapshot = peers.right.sequence()
        expect(snapshot[2]).toEqual([])
        const extension = publish(peers.left, () =>
          peers.left.insert({ value: ['X'], at: 2 })
        )
        expect(
          sequenceInsertions(peers.left.sequence())
            .filter(([c]) => c[5] > 0)
            .map(([c]) => c[5])
        ).toEqual([3])
        restored = new Projection({
          mode: 'list',
          authorID: 2,
          trustedSequence: snapshot,
        })
        const received = observe(restored, () =>
          delivery === 'gossip'
            ? restored!.apply(extension)
            : restored!.merge(peers.left.sequence())
        )
        expect(received.violations).toEqual([])
        peers.left.apply(removal)
        expect(restored.footage()).toEqual(['X'])
        expect(peers.left.footage()).toEqual(['X'])
      } finally {
        restored?.destroy()
        peers.left.destroy()
        peers.right.destroy()
      }
    }
  )

  it('preserves independent offline edits through repeated snapshots and delayed redelivery', () => {
    return fc.assert(
      fc.property(
        fc.array(fc.string({ minLength: 1, maxLength: 5 }), {
          minLength: 1,
          maxLength: 20,
        }),
        fc.uniqueArray(fc.integer({ min: 0, max: 0xffffffff }), {
          minLength: 2,
          maxLength: 2,
        }),
        fc.array(
          fc.record({
            at: fc.nat(),
            remove: fc.boolean(),
            value: fc.string({ maxLength: 8 }),
          }),
          { minLength: 1, maxLength: 30 }
        ),
        (original, authors, edits) => {
          const peers = partition(
            original.map((value) => `original:${value}`),
            authors
          )
          let left = peers.left
          const expected = original.map((value) => `original:${value}`)
          try {
            const delayed = edits.map((edit, index) => {
              const at = edit.at % (expected.length + 1)
              if (edit.remove && at < expected.length) {
                expected.splice(at, 1)
                return publish(peers.right, () =>
                  peers.right.remove({ start: at, end: at + 1 })
                )
              }
              const value = `new:${index}:${edit.value}`
              expected.splice(at, 0, value)
              return publish(peers.right, () =>
                peers.right.insert({ value: [value], at })
              )
            })
            const removal = publish(left, () => left.remove())
            for (let restart = 0; restart < 3; ++restart) {
              const snapshot = left.sequence()
              expect(snapshot[2]).toEqual([])
              left.destroy()
              left = new Projection({
                mode: 'list',
                authorID: authors[0],
                trustedSequence: structuredClone(snapshot),
              })
            }
            for (const packet of delayed.slice().reverse()) left.apply(packet)
            for (const packet of delayed) left.apply(packet)
            left.apply(peers.initial)
            const received = observe(peers.right, () =>
              peers.right.apply(removal)
            )
            expect(received.violations).toEqual([])
            expect(left.footage()).toEqual(
              expected.filter((value) => value.startsWith('new:'))
            )
            expect(peers.right.footage()).toEqual(left.footage())
            if (received.gossip) left.apply(received.gossip)
            const compacted = left.sequence()
            expect(
              sequenceInsertions(compacted).every(([c]) => (c[5] | 0) > 0)
            ).toBe(true)
          } finally {
            left.destroy()
            peers.right.destroy()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

type Register = Projection<'tuple' | 'map' | 'value', string>

function capture<M extends Mode, A>(
  peer: Projection<M, string, A>,
  edit: () => void
): unknown {
  const entries: unknown[] = []
  const listener = (event: { detail: readonly unknown[] }) =>
    entries.push(...event.detail.slice(1))
  peer.addEventListener('gossip', listener)
  try {
    edit()
  } finally {
    peer.removeEventListener('gossip', listener)
  }
  return [peer.id, ...entries]
}

function sequencePeers(
  mode: 'list' | 'text',
  edits: readonly { at: number; value: string }[]
) {
  const left = new Projection<'list' | 'text', string, string>({
    mode,
    authorID: 1,
    attachments: { inheritance: false },
  })
  const right = new Projection<'list' | 'text', string, string>({
    mode,
    authorID: 2,
    trustedSequence: left.sequence(),
    attachments: { inheritance: false },
  })
  left.merge(right.sequence())
  const initial: unknown[] = []
  for (const [index, edit] of edits.entries()) {
    const at =
      edit.at === Number.MAX_SAFE_INTEGER
        ? left.length
        : edit.at % (left.length + 1)
    const packet = capture(left, () =>
      left.insert({
        value: mode === 'text' ? edit.value : edit.value.split(''),
        at,
        attachment: `initial:${index}`,
      })
    )
    initial.push(packet)
    right.apply(packet)
  }
  return { left, right, initial }
}

function registers(
  mode: Register['mode'],
  values: string[],
  authors: readonly number[] = [1, 2]
) {
  const left: Register = new Projection({
    mode,
    authorID: authors[0],
  })
  const right: Register = new Projection({
    mode,
    authorID: authors[1],
    trustedSequence: left.sequence(),
  })
  left.merge(right.sequence())
  const seed = left.sequence()
  const initial = capture(left, () => {
    if (mode === 'map')
      for (const [index, value] of values.entries())
        left.insert({ value, at: `key:${index}` })
    else
      left.insert({
        value: mode === 'tuple' ? values : values[0],
        at: mode === 'tuple' ? 0 : undefined,
      })
  })
  right.apply(initial)
  return { left, right, initial, seed }
}

function registerView(peer: Register) {
  return peer.mode === 'map'
    ? peer.footage({ withAttachments: true })
    : peer.footage()
}

/** Registers both Authors before the partition. No later Gossip or ACK is forwarded automatically. */
function partition(values: string[], authors: readonly number[] = [1, 2]) {
  const left = new Projection<'list', string>({
    mode: 'list',
    authorID: authors[0],
    trustedSequence: emptySequence,
  })
  const right = new Projection<'list', string>({
    mode: 'list',
    authorID: authors[1],
    trustedSequence: left.sequence(),
  })
  left.merge(right.sequence())
  const initial = publish(left, () => left.insert({ value: values, at: 0 }))
  right.apply(initial)
  return { left, right, initial }
}

/** Independently encoded malformed snapshots exercise native rejection before mutation. */
function invalidSnapshot(kind: string) {
  const cases: Record<string, readonly CoordinateInsertion<string>[]> = {
    'invalid-parent-reference': [[[1, 0, 0, 2, 0, -1]]],
    'invalid-parent-kind': [[[1, 0, 0, 2, 0, -1]]],
    'self-parent-reference': [[[1, 0, 0, 2, 0, -1]]],
    'chain-clock-gap': [[[1, 0, 0, 2, 0, -1]], [[1, 5, 0, 2, 2, -1]]],
    'mixed-chain-sessions': [[[1, 0, 0, 2, 0, -1]], [[3, 0, 0, 2, 2, -1]]],
    'invalid-mask-length': [[[1, 0, 0, 2, 0, -0x80000000]]],
    'overflowed-mask-range': [[[1, 0, 0xffffffff, 2, 0, -1]]],
    'mixed-mask-targets': [[[1, 0, 0, 2, 0, -1]], [[3, 0, 0, 2, 2, -1]]],
    'uncovered-implicit-root': [[[1, 0, 1, 2, 0, -1]]],
    'uncovered-omitted-root': [
      [
        [0, 0, 0, 1, 0, 2],
        ['a', 'b'],
      ],
      [[1, 0, 0, 2, 0, -1]],
    ],
    'negative-omission-bit': [
      [
        [0, 0, 0, 1, 0, 2],
        ['a', 'b'],
      ],
      [[1, 0, 0, 2, 0, -1]],
    ],
  }
  const snapshot = makeSequence([], cases[kind])
  const bytes = Array.from(snapshot[1])
  bytes[0] =
    kind === 'negative-omission-bit' || kind === 'uncovered-omitted-root'
      ? 5
      : 4
  if (bytes[0] === 5)
    bytes.splice(2, 0, kind === 'negative-omission-bit' ? 2 : 1)
  if (kind.includes('parent')) {
    bytes[0] = 6
    bytes.splice(2, 0, 1)
    bytes.splice(
      bytes.length - 1,
      0,
      kind === 'invalid-parent-kind'
        ? 3
        : kind === 'self-parent-reference'
          ? 12
          : 16
    )
  } else if (kind.includes('chain')) bytes[0] = 68
  return [snapshot[0], Uint8Array.from(bytes), snapshot[2]]
}
