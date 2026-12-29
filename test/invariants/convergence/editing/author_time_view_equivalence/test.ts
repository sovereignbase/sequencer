import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Distinct historical anchors must reproduce author-time relationships without requiring same-anchor competition. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Sequence } from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('author-time view equivalence', () => {
  /**
   * Verifies that same-author insertions preserve the exact anchor points visible
   * in the author's Projection when each operation was created.
   */
  it('orders same-author insertions by the view in which they were authored', () => {
    const source = new Projection<'list', string>({
      mode: 'list',
      authorID: 100,
      trustedSequence: emptySequence,
    })
    /**
     * Author all mutations sequentially on one replica so every operation is
     * created against the exact Projection produced by the preceding edits.
     */
    const mutations = [
      publish(source, () => source.insert({ value: ['root'], at: 0 })),
      publish(
        // `first` anchors before `root`: (root, 0).
        source,
        () =>
          // `first` anchors before `root`: (root, 0).
          source.insert({ value: ['first'], at: 0 })
      ),
      publish(
        // `second` anchors before `first`: (first, 0).
        source,
        () =>
          // `second` anchors before `first`: (first, 0).
          source.insert({ value: ['second'], at: 0 })
      ),
      publish(
        // `middle` anchors after `second`: (second, 1).
        source,
        () =>
          // `middle` anchors after `second`: (second, 1).
          source.insert({ value: ['middle'], at: 1 })
      ),
      publish(
        // `fourth` anchors before `second`: (second, 0).
        source,
        () =>
          // `fourth` anchors before `second`: (second, 0).
          source.insert({ value: ['fourth'], at: 0 })
      ),
      publish(
        // `fifth` anchors before `fourth`: (fourth, 0).
        source,
        () =>
          // `fifth` anchors before `fourth`: (fourth, 0).
          source.insert({ value: ['fifth'], at: 0 })
      ),
    ]
    const empty = emptySequence
    /**
     * Baseline reconstruction using the same order in which the operations were
     * originally authored.
     */
    const ordered = deliver(empty, mutations)
    /**
     * Reconstruct the same operation set in a unordered delivery order.
     */
    const unordered = deliver(empty, [
      mutations[0],
      mutations[1],
      mutations[3],
      mutations[4],
      mutations[2],
      mutations[5],
    ])
    const expected = ['fifth', 'fourth', 'second', 'middle', 'first', 'root']
    // Both delivery orders must reconstruct the exact authored Projection.
    expect(ordered.footage()).toEqual(expected)
    expect(unordered.footage()).toEqual(expected)
  })
})
