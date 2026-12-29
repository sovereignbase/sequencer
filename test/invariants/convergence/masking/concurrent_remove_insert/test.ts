import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** A removal owns original Frames rather than concurrent Footage beside its target. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import { project_seed, deliver } from '../../../../.helpers/replica.ts'
describe('concurrent remove and insert', () => {
  /**
   * Verifies that a remove only removes the Insertion it was authored against and
   * does not consume a concurrent Insertion anchored beside that content.
   */
  it('keeps the concurrent insertion outside the origin remove', () => {
    const base = project_seed(['a', 'b', 'c'])
    const retained = base.sequence()
    // Fork two replicas from the same acknowledged Sequence so the removal and
    // insertion are authored concurrently.
    const deleting = new Projection<'list', string>({
      mode: 'list',
      authorID: 31,
      trustedSequence: retained,
    })
    const inserting = new Projection<'list', string>({
      mode: 'list',
      authorID: 32,
      trustedSequence: retained,
    })
    // Remove only the original `b`.
    const deletion = publish(deleting, () =>
      deleting.remove({ start: 1, end: 2 })
    )
    // Concurrently insert at the boundary immediately after `b`.
    const insertion = publish(inserting, () =>
      inserting.insert({ value: ['beside'], at: 2 })
    )
    // Reconstruct the same concurrent operation set in opposite delivery orders.
    const remove_first = deliver(retained, [deletion, insertion])
    const insert_first = deliver(retained, [insertion, deletion])
    // Delivery order must not change the resulting Projection.
    expect(insert_first.footage()).toEqual(remove_first.footage())
    // The remove owns the original `b`, not the concurrent insertion beside it.
    expect(remove_first.footage()).toEqual(['a', 'beside', 'c'])
  })
})
