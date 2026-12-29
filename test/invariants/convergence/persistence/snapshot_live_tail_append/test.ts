import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import {
  insertion,
  acknowledgement,
  gossipInsertions,
} from '../../../../.shared/cues.ts'
/** Snapshot-based offline appends must converge with continuing live replacement history before and after acknowledgement consensus. */
import {
  makeSequence,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
describe.each(['ordered', 'reverse', 'shuffled'] as const)(
  'snapshot/live tail append with %s delivery',
  (delivery) => {
    it.each([2, 4, 128])(
      'converges across %i replacements before and after hydration',
      (replacements) => {
        const live = new Projection<'list', number>({
          mode: 'list',
          authorID: 2,
          trustedSequence: makeSequence(
            [],
            [
              [
                [0, 0, 0, 100, 0, 2],
                [0, 1],
              ],
            ]
          ),
        })
        // The joining author has not received the masks, so compaction cannot retire them.
        live.apply([live.id, acknowledgement([1])])
        for (let index = 0; index < replacements; ++index)
          live.replace({ value: [index + 2], start: 1, end: 2 })
        const hydrated = new Projection<'list', number>({
          mode: 'list',
          authorID: 1,
          trustedSequence: structuredClone(live.sequence()),
        })
        expect(hydrated.footage()).toEqual(live.footage())
        const append = publish(hydrated, () =>
          hydrated.insert({ value: [999], at: hydrated.length })
        )
        expect(hydrated.footage()).toEqual([0, replacements + 1, 999])
        const updates: Array<Gossip<number, 'list'>> = []
        for (let index = 0; index < replacements; ++index)
          updates.push(
            structuredClone(
              publish(live, () =>
                live.replace({
                  value: [index + replacements + 2],
                  start: 1,
                  end: 2,
                })
              )
            )
          )
        const ordered =
          delivery === 'reverse'
            ? [...updates].reverse()
            : delivery === 'shuffled'
              ? [
                  ...updates.filter((_, index) => index % 2 !== 0),
                  ...updates.filter((_, index) => index % 2 === 0),
                ]
              : updates
        for (const update of ordered) hydrated.apply(update)
        live.apply(append)
        const expected = [0, 999, replacements * 2 + 1]
        for (const peer of [live, hydrated]) {
          expect(peer.footage()).toEqual(expected)
          expect(
            Array.from({ length: peer.length }, (_, index) =>
              peer.frame({ at: index })
            )
          ).toEqual(expected)
        }
        // Return the final ACK only after the joining peer has received every mask.
        live.apply(
          observe(hydrated, () => hydrated.apply(updates.at(-1)!)).gossip!
        )
        for (const peer of [live, hydrated]) {
          const compacted = peer.sequence()
          expect(
            sequenceInsertions(compacted).every(
              (entry) => ((entry[0] as ReadonlyArray<number>)[5] | 0) > 0
            )
          ).toBe(true)
          expect(
            new Projection<'list', number>({
              mode: 'list',
              authorID: 4,
              trustedSequence: structuredClone(compacted),
            }).footage()
          ).toEqual(expected)
        }
      }
    )
  }
)
it('preserves competing offline tail appends before a later mask-end replacement', () => {
  const live = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: makeSequence(
      [[1], [2], [3]],
      [
        [
          [0, 0, 0, 100, 0, 2],
          ['a', 'old'],
        ],
      ]
    ),
  })
  live.replace({ value: ['previous'], start: 1, end: 2 })
  live.replace({ value: ['tail'], start: 1, end: 2 })
  const snapshot = live.sequence()
  const first = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: structuredClone(snapshot),
  })
  const second = new Projection<'list', string>({
    mode: 'list',
    authorID: 3,
    trustedSequence: structuredClone(snapshot),
  })
  const appendFirst = publish(first, () =>
    first.insert({ value: ['X'], at: 2 })
  )
  const appendSecond = publish(second, () =>
    second.insert({ value: ['Y'], at: 2 })
  )
  first.apply(appendSecond)
  second.apply(appendFirst)
  const replacement = publish(live, () =>
    live.replace({ value: ['new'], start: 1, end: 2 })
  )
  live.apply(appendFirst)
  live.apply(appendSecond)
  first.apply(replacement)
  second.apply(replacement)
  const ordered =
    gossipInsertions(appendFirst)[0][0][3] >
    gossipInsertions(appendSecond)[0][0][3]
      ? ['X', 'Y']
      : ['Y', 'X']
  for (const peer of [live, first, second])
    expect(peer.footage()).toEqual(['a', ...ordered, 'new'])
})
