import { emptySequence, publish } from '../../../../.helpers/replica.ts'
/** A replacement followed by insertion must resolve against the surviving local gate boundary. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
describe('local replace gate', () => {
  /**
   * Verifies that a local replacement leaves the gate positioned against the left
   * side of the replaced region so that a following insertion resolves against the
   * replacement Footage rather than the original Strip boundary.
   */
  it('keeps the gate index on the left side of a same-strip replacement', () => {
    const sequence = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    // Establish one three-Frame Strip.
    sequence.insert({ value: ['a', 'b', 'c'], at: 0 })
    // Replace the first two Frames within that same Strip.
    sequence.replace({ value: ['x', 'y'], start: 0, end: 2 })
    // Insert at the visible boundary between the two replacement Frames.
    sequence.insert({ value: ['z'], at: 1 })
    expect(sequence.footage()).toEqual(['x', 'z', 'y', 'c'])
  })
})
