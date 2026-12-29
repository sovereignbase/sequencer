import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, SequencerError } from '../../src/typescript/class.js'

describe.each(modes())('Projection.destroy() in %s mode', (mode) => {
  it('is idempotent and rejects subsequent reads, edits and replication calls', () => {
    const p = new Projection({ mode, authorID: 1 })
    p.destroy()
    fc.assert(
      fc.property(fc.anything(), (input) => {
        expect(() => p.destroy()).not.toThrow()
        expect(() => p.attachments()).toThrow(SequencerError)
        expect(() => p.frame()).toThrow(SequencerError)
        expect(() => p.footage()).toThrow(SequencerError)
        expect(() => p.sequence()).toThrow(SequencerError)
        expect(() => p.length).toThrow(SequencerError)
        expect(() =>
          p.insert({ value: input, at: mode === 'value' ? undefined : 0 })
        ).toThrow(SequencerError)
        expect(() => p.remove()).toThrow(SequencerError)
        expect(() => p.replace({ value: input })).toThrow(SequencerError)
        expect(() => p.group(() => {})).toThrow(SequencerError)
        expect(() => p.retire(1)).toThrow(SequencerError)
        expect(() => p.apply(input)).toThrow(SequencerError)
        expect(() => p.merge(input)).toThrow(SequencerError)
      }),
      { numRuns: 60 }
    )
  })

  it('keeps another live Projection independent while handles are reused', () => {
    const stable = new Projection({ mode: 'value', authorID: 2 })
    stable.insert({ value: 'retained' })
    try {
      fc.assert(
        fc.property(fc.anything(), () => {
          const temporary = new Projection({ mode, authorID: 1 })
          temporary.destroy()
          expect(stable.frame()).toBe('retained')
        }),
        { numRuns: 100 }
      )
    } finally {
      stable.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
