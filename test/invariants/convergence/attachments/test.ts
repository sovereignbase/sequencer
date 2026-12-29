import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../src/typescript/class.ts'
import { sequenceMetadata } from '../../../../benchmark/.shared/sequence.ts'

describe.each(['list', 'text'] as const)(
  'Attachment convergence in %s mode',
  (mode) => {
    it('preserves concurrent attachments through range reads, hydration and acknowledged deletion', () => {
      const { a, b, fromA, fromB } = peers(mode)
      let restored: typeof a | undefined
      try {
        a.insert({
          value: mode === 'text' ? 'a' : ['a'],
          at: 0,
          attachment: 'left',
        })
        b.insert({
          value: mode === 'text' ? 'b' : ['b'],
          at: 0,
          attachment: 'right',
        })
        for (const packet of fromA.splice(0)) b.apply(packet)
        for (const packet of fromB.splice(0)) a.apply(packet)
        const segments = a.footage({ withAttachments: true })
        expect(b.footage({ withAttachments: true })).toEqual(segments)
        expect(
          new Set(
            segments.map(([value, attachment]) =>
              [String(value), attachment].join(':')
            )
          )
        ).toEqual(new Set(['a:left', 'b:right']))
        expect(b.attachments()).toEqual(a.attachments())
        expect(a.attachments()).toEqual([
          0,
          1,
          segments[0][1],
          1,
          2,
          segments[1][1],
        ])
        restored = new Projection({
          mode,
          authorID: 3,
          trustedSequence: a.sequence(),
        })
        expect(restored.footage({ withAttachments: true })).toEqual(segments)
        expect(restored.attachments()).toEqual(a.attachments())

        a.remove({ start: 0, end: 1 })
        for (const packet of fromA.splice(0)) b.apply(packet)
        for (const packet of fromB.splice(0)) a.apply(packet)
        expect(a.footage({ withAttachments: true })).toEqual([segments[1]])
        expect(b.footage({ withAttachments: true })).toEqual([segments[1]])
        expect(a.attachments()).toEqual([0, 1, segments[1][1]])
        const compacted = a.sequence()
        expect(
          sequenceMetadata(compacted[1]).insertions.map((entry) => entry[5])
        ).toEqual([1])
        expect(compacted[3]).toEqual([segments[1][1]])
        expect(restored.footage({ withAttachments: true })).toEqual(segments)
      } finally {
        restored?.destroy()
        b.destroy()
        a.destroy()
      }
    })
  }
)

function peers(mode: 'list' | 'text') {
  const a = new Projection<typeof mode, string, string>({ mode, authorID: 1 }),
    b = new Projection<typeof mode, string, string>({
      mode,
      authorID: 2,
      trustedSequence: a.sequence(),
    }),
    fromA: unknown[] = [],
    fromB: unknown[] = []
  a.merge(b.sequence())
  a.addEventListener('gossip', ({ detail }) => fromA.push(detail))
  b.addEventListener('gossip', ({ detail }) => fromB.push(detail))
  return { a, b, fromA, fromB }
}
