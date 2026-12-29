import { emptySequence, publish } from '../../../../.helpers/replica.ts'
/** Delivering one complete root subtree first must not interleave it with a later competing subtree. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('concurrent root subtree', () => {
  /**
   * Verifies that a complete concurrent root subtree retains its deterministic
   * position even when that subtree is delivered before the competing root.
   */
  it('orders a complete concurrent subtree delivered before the other root', () => {
    const primary = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const concurrent = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const mutations: Array<Gossip<string, 'list'>> = [
      publish(primary, () =>
        primary.insert({ value: ['primary-root'], at: 0 })
      ),
      publish(
        // First virtual-root competitor.
        concurrent,
        () => concurrent.insert({ value: ['concurrent-root'], at: 0 })
      ),
      publish(
        // Independently authored virtual-root competitor.
        primary,
        () => primary.insert({ value: ['primary-2'], at: 0 })
      ),
      publish(primary, () => primary.insert({ value: ['primary-3'], at: 0 })),
      publish(
        // Descendant remains with the primary root.
        concurrent,
        () => concurrent.insert({ value: ['concurrent-4'], at: 0 })
      ),
      publish(
        // Descendant remains with the concurrent root.
        primary,
        () => primary.insert({ value: ['primary-5'], at: 0 })
      ),
    ]
    const empty = emptySequence
    // Deliver operations in their original creation order.
    const ordered = deliver(empty, mutations)
    // Deliver the complete concurrent subtree before the competing primary root.
    const hostile = deliver(empty, [
      mutations[1],
      mutations[4],
      mutations[0],
      mutations[2],
      mutations[3],
      mutations[5],
    ])
    // Delivery order must not change the resulting Projection.
    expect(hostile.footage()).toEqual(ordered.footage())
    // Every authored Frame must survive exactly once.
    expect(new Set(ordered.footage())).toEqual(
      new Set([
        'concurrent-4',
        'concurrent-root',
        'primary-5',
        'primary-3',
        'primary-2',
        'primary-root',
      ])
    )
  })
})
