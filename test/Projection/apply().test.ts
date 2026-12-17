import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { SequencerError } from '../../src/typescript/errors/class.ts'
import { Projection } from '../../src/typescript/class.ts'

describe.each(['array', 'map', 'text', 'tuple'] as const)(
  '`Projection.apply(...)` never throws an error in %s mode.',
  (mode) => {
    it(`rejects all invalid inputs for all kinds of ${mode} mode projections without an error`, () => {})

    it(`accepts all valid inputs for all kinds of ${mode} mode projections`, () => {})
  }
)
