import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Local authoring and remote application must resolve the same boundary through replacement fragmentation. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
/**
 * Delivers one locally authored Gossip update to another replica and returns any
 * acknowledgement immediately to the author.
 */
const gossip = <T>(
  author: Projection<'list', T>,
  receiver: Projection<'list', T>,
  delta: Gossip<T, 'list'>
): void => {
  const acknowledgements = observe(receiver, () => receiver.apply(delta)).gossip
  if (acknowledgements) author.apply(acknowledgements)
}
describe('apply equivalence at a fragmented boundary', () => {
  /**
   * Verifies that an insertion anchored exactly at a previously fragmented
   * Projection boundary resolves to the same structural position locally and
   * remotely.
   */
  it('anchors a boundary insertion identically at its author and receiver', () => {
    const author = new Projection<'list', number>({
      mode: 'list',
      authorID: 100,
      trustedSequence: emptySequence,
    })
    const receiver = new Projection<'list', number>({
      mode: 'list',
      authorID: 101,
      trustedSequence: emptySequence,
    })
    // Establish the original Strip and replicate it immediately.
    gossip(
      author,
      receiver,
      publish(author, () => author.insert({ value: [1, 1], at: 0 }))
    )
    // Replace the complete visible range, leaving structural edit history
    // behind the `[2, 2]` Projection.
    gossip(
      author,
      receiver,
      publish(author, () => author.replace({ value: [2, 2], start: 0, end: 2 }))
    )
    // Insert another Strip before the replaced range. The visible boundary
    // between `[3, 3]` and `[2, 2]` is now the target of the actual regression.
    gossip(
      author,
      receiver,
      publish(author, () => author.insert({ value: [3, 3], at: 0 }))
    )
    expect(author.footage()).toEqual([3, 3, 2, 2])
    expect(receiver.footage()).toEqual(author.footage())
    // Insert exactly at the fragmented boundary. Local insertion and remote
    // apply must resolve that boundary to the same structural anchor.
    gossip(
      author,
      receiver,
      publish(author, () => author.insert({ value: [7, 7], at: 2 }))
    )
    expect(author.footage()).toEqual([3, 3, 7, 7, 2, 2])
    expect(receiver.footage()).toEqual(author.footage())
  })
})
