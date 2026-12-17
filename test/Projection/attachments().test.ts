import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { SequencerError } from '../../src/typescript/errors/class.ts'
import { Projection } from '../../src/typescript/class.ts'

describe('`Projection.attachments(...)` rejects all inputs in tuple mode.', () => {
  it('throws a caller error regardless of input', () => {
    const projection = new Projection({ mode: 'tuple', actorID: 0 })

    expect(() => projection.attachments()).toThrow(SequencerError)

    fc.assert(
      fc.property(
        fc.oneof(
          fc.anything(),
          fc.bigInt(),
          fc.constantFrom(Symbol(), () => {}, undefined, null),
          fc.record(
            {
              inclusiveStart: fc.nat(),
              exclusiveEnd: fc.nat(),
            },
            { requiredKeys: [] }
          )
        ),
        (params) => {
          expect(() => projection.attachments(params as never)).toThrow(
            SequencerError
          )
        }
      ),
      { numRuns: 10_000 }
    )
  })
})

describe.each(['array', 'text'] as const)(
  '`Projection.attachments(...)` handles parameters as expected in %s mode.',
  (mode) => {
    it('treats all inputs without recognized parameters as omitted parameters', () => {})

    it('rejects all invalid or out-of-bounds range endpoints with a caller error', () => {})

    it('accepts all valid range endpoints and returns attachments as a flat sequence of [inclusiveStart, exclusiveEnd, attachment] triples', () => {})
  }
)
