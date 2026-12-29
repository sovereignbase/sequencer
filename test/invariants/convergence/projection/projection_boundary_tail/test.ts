import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Late concurrent children must survive tail replacement history and restart. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('tail replace remove', () => {
  it('keeps late insertions visible inside repeated tail replacement history', () => {
    const primary = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const peer = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const root = publish(primary, () =>
      primary.insert({ value: ['a', 'b'], at: 0 })
    )
    peer.apply(root)
    const mutations: Array<Gossip<string, 'list'>> = []
    let concurrent: Gossip<string, 'list'> = [primary.id]
    for (let index = 0; index < 64; ++index) {
      const update = publish(primary, () =>
        primary.replace({ value: [String(index)], start: 1, end: 2 })
      )
      mutations.push(update)
      if (index < 2) peer.apply(update)
      if (index === 1)
        concurrent = publish(peer, () =>
          peer.insert({ value: ['concurrent'], at: 1 })
        )
    }
    primary.frame({ at: 0 })
    primary.apply(concurrent)
    for (const update of mutations.slice(2)) peer.apply(update)
    expect(primary.footage()).toEqual(['a', 'concurrent', '63'])
    expect(peer.footage()).toEqual(primary.footage())
    const replacement = publish(primary, () =>
      primary.replace({ value: ['final'], start: 2, end: 3 })
    )
    peer.apply(replacement)
    const expected = ['a', 'concurrent', 'final']
    expect(primary.footage()).toEqual(expected)
    expect(peer.footage()).toEqual(primary.footage())
    const history = [root, ...mutations, concurrent, replacement]
    for (const order of [history, [...history].reverse()]) {
      const receiver = deliver(emptySequence, order)
      expect(receiver.footage()).toEqual(expected)
      expect(receiver.footage()).toEqual(primary.footage())
    }
  })
  /**
   * Verifies that a replacement Insert remains paired with its remove when the
   * replaced Frame sits at the tail of its local branch and reconstruction occurs
   * before the replace is delivered.
   */
  it('keeps the replacement paired with its remove through restart', () => {
    const primary = new Projection<'list', string>({
      mode: 'list',
      authorID: 100,
      trustedSequence: emptySequence,
    })
    const concurrent = new Projection<'list', string>({
      mode: 'list',
      authorID: 101,
      trustedSequence: emptySequence,
    })
    const mutations: Array<Gossip<string, 'list'>> = [
      publish(primary, () => primary.insert({ value: ['root'], at: 0 })),
      publish(primary, () =>
        primary.insert({
          value: ['branch-0', 'branch-1', 'branch-2', 'branch-3'],
          at: 0,
        })
      ),
      publish(concurrent, () =>
        concurrent.insert({ value: ['concurrent'], at: 0 })
      ),
      publish(
        // Independent root outside the replacement's targets.
        primary,
        () => primary.replace({ value: ['replacement'], start: 4, end: 5 })
      ),
      publish(
        // Mask owns only the original tail Frame.
        primary,
        () => primary.insert({ value: ['head-4'], at: 0 })
      ),
      publish(primary, () => primary.insert({ value: ['head-5'], at: 0 })),
    ]
    const empty = emptySequence
    // Reference path with uninterrupted delivery.
    const ordered = deliver(empty, mutations)
    // Restart after the first three mutations, before the tail replace and the
    // following head insertions are applied.
    const restarted = deliver(empty, mutations, 3)
    // Restart must not change the resulting visible Projection.
    expect(restarted.footage()).toEqual(ordered.footage())
    // The original `root` must be gone, while its replacement and every other
    // surviving insertion remain present.
    expect(new Set(ordered.footage())).toEqual(
      new Set([
        'concurrent',
        'head-5',
        'head-4',
        'branch-0',
        'branch-1',
        'branch-2',
        'branch-3',
        'replacement',
      ])
    )
  })
})
