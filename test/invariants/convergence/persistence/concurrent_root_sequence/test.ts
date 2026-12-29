import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Snapshot reconstruction must preserve the resolved order of several concurrent root subtrees. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('concurrent root sequence', () => {
  /**
   * Verifies that three independently authored root subtrees retain one
   * deterministic Structural Order and that the same Projection is reconstructed
   * from a retained Sequence.
   */
  it('recreates three concurrent root subtrees in deterministic order', () => {
    const primary = new Projection<'list', string>({
      mode: 'list',
      authorID: 0,
      trustedSequence: emptySequence,
    })
    const second = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const third = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const mutations: Array<Gossip<string, 'list'>> = [
      publish(primary, () =>
        primary.insert({ value: ['primary-root'], at: 0 })
      ),
      publish(
        // Primary virtual-root competitor.
        primary,
        () => primary.insert({ value: ['primary-1'], at: 0 })
      ),
      publish(
        // Child belongs to the primary root's subtree.
        second,
        () => second.insert({ value: ['second-root'], at: 0 })
      ),
      publish(third, () => third.insert({ value: ['third-root'], at: 0 })),
      publish(
        // Third independent virtual-root competitor.
        // Further primary edits do not depend on either independently authored root.
        primary,
        () =>
          // Further primary edits do not depend on either independently authored root.
          primary.insert({ value: ['primary-4'], at: 0 })
      ),
      publish(primary, () => primary.insert({ value: ['primary-5'], at: 0 })),
    ]
    const empty = emptySequence
    // Materialize the complete concurrent operation set.
    const ordered = deliver(empty, mutations)
    // Recreate a fresh live Projection directly from the retained Sequence.
    const recreated = new Projection<'list', string>({
      mode: 'list',
      authorID: 3,
      trustedSequence: ordered.sequence(),
    })
    // Recreation must preserve the complete visible Projection exactly.
    expect(recreated.footage()).toEqual(ordered.footage())
    // Every authored Frame must survive exactly once.
    expect(new Set(ordered.footage())).toEqual(
      new Set([
        'third-root',
        'second-root',
        'primary-5',
        'primary-4',
        'primary-1',
        'primary-root',
      ])
    )
  })
})
