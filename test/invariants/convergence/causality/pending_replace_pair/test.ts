import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Pending replacement must retain removal-before-insertion order when its parent arrives. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
describe('pending replace pair', () => {
  /**
   * Verifies that a Replace received before its causal parent retains the internal
   * Remove -> replacement Insert ordering while pending.
   */
  it('preserves remove-before-replacement order after its parent arrives', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 100,
      trustedSequence: emptySequence,
    })
    // Create a parent insertion followed by a Replace targeting that parent.
    const parent = publish(author, () =>
      author.insert({ value: ['parent'], at: 0 })
    )
    const replacement = publish(author, () =>
      author.replace({ value: ['replacement'], start: 0, end: 1 })
    )
    // Ordered receiver observes the causal order directly.
    const ordered = new Projection<'list', string>({
      mode: 'list',
      authorID: 200,
      trustedSequence: emptySequence,
    })
    ordered.apply(parent)
    ordered.apply(replacement)
    // Pending receiver sees the dependent Replace before its parent.
    const pending = new Projection<'list', string>({
      mode: 'list',
      authorID: 201,
      trustedSequence: emptySequence,
    })
    pending.apply(replacement)
    // Arrival of the missing parent must unlock the retained Replace without
    // changing the Replace pair's internal ordering.
    pending.apply(parent)
    expect(pending.length).toBe(ordered.length)
    expect(pending.frame({ at: 0 })).toBe(ordered.frame({ at: 0 }))
    expect(pending.frame({ at: 0 })).toBe('replacement')
  })
})
