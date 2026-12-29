import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, SequencerError } from '../../src/typescript/class.js'
import { sequenceMetadata } from '../../benchmark/.shared/sequence.ts'

describe.each(modes())('Projection.retire() in %s mode', (mode) => {
  it('removes registered Authors from future compaction membership and is idempotent', () => {
    const p = new Projection({ mode, authorID: 1 }),
      other = new Projection({
        mode,
        authorID: 2,
        trustedSequence: p.sequence(),
      })
    try {
      p.merge(other.sequence())
      expect(
        sequenceMetadata(p.sequence()[1])
          .frontiers.map((row) => row[0])
          .sort()
      ).toEqual([1, 2])
      p.retire(2)
      p.retire(2)
      expect(
        sequenceMetadata(p.sequence()[1]).frontiers.map((row) => row[0])
      ).toEqual([1])
    } finally {
      other.destroy()
      p.destroy()
    }
  })
  it('rejects invalid Author IDs', () => {
    const p = new Projection({ mode, authorID: 1 })
    try {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.anything(),
            fc.double(),
            fc.constantFrom(NaN, Infinity, -1, 0x100000000)
          ),
          (authorID) => {
            if (
              typeof authorID !== 'number' ||
              !Number.isInteger(authorID) ||
              authorID < 0 ||
              authorID > 0xffffffff
            )
              expect(() => p.retire(authorID as never)).toThrow(SequencerError)
          }
        ),
        { numRuns: 200 }
      )
    } finally {
      p.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
