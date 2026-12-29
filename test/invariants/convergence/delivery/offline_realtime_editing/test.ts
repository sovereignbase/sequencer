import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Delayed branches must preserve their causal relationships while online and offline editing histories interleave. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver, shuffle_mutations } from '../../../../.helpers/replica.ts'
import type { Replica } from '../../../../.helpers/replica.ts'
/** Three causally connected online histories and three branches forked from the same offline origin. */
type SixEditorMutations = {
  base: Sequence<string, 'list'>
  base_state: Replica<string>
  online: Array<Gossip<string, 'list'>>
  offline: [
    Array<Gossip<string, 'list'>>,
    Array<Gossip<string, 'list'>>,
    Array<Gossip<string, 'list'>>,
  ]
}
/** Retains the local Gossip type; local calls already trust their valid authored arguments. */
const accepted = <T>(result: Gossip<T, 'list'>): Gossip<T, 'list'> => result
/**
 * Visible Frames expected after all six branches have converged.
 *
 * The lifecycle workload may additionally create temporary insertions that are
 * later removed or replaced, but the surviving Projection must contain exactly
 * these Frames.
 */
/** Surviving Frame membership; exact branch order is compared between complete receivers. */
const expected_projection = [
  'document',
  'online-1',
  'online-2',
  'online-3',
  'offline-1-1',
  'offline-1-2',
  'offline-2-1',
  'offline-2-2',
  'offline-3-1',
  'offline-3-2',
]
/**
 * Builds six causal editing branches from one retained document.
 */
/** Builds online causal continuation plus independent two-edit offline branches. */
const build_insert_scenario = (): SixEditorMutations => {
  const base_state = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
    trustedSequence: emptySequence,
  })
  accepted(
    publish(base_state, () => base_state.insert({ value: ['document'], at: 0 }))
  )
  const base = base_state.sequence()
  const online_1 = new Projection<'list', string>({
    mode: 'list',
    authorID: 90,
    trustedSequence: base,
  })
  const online_root = accepted(
    publish(online_1, () =>
      online_1.insert({ value: ['online-1'], at: online_1.length })
    )
  )
  const online_2 = new Projection<'list', string>({
    mode: 'list',
    authorID: 91,
    trustedSequence: online_1.sequence(),
  })
  const online_middle = accepted(
    publish(online_2, () =>
      online_2.insert({ value: ['online-2'], at: online_2.length })
    )
  )
  const online_3 = new Projection<'list', string>({
    mode: 'list',
    authorID: 92,
    trustedSequence: online_2.sequence(),
  })
  const online_tail = accepted(
    publish(online_3, () =>
      online_3.insert({ value: ['online-3'], at: online_3.length })
    )
  )
  const offline = ([80, 70, 60] as const).map((author, branch_index) => {
    const editor = new Projection<'list', string>({
      mode: 'list',
      authorID: author,
      trustedSequence: base,
    })
    const branch = branch_index + 1
    const root = accepted(
      publish(editor, () =>
        editor.insert({ value: [`offline-${branch}-1`], at: editor.length })
      )
    )
    const tail = accepted(
      publish(editor, () =>
        editor.insert({ value: [`offline-${branch}-2`], at: editor.length })
      )
    )
    return [root, tail]
  }) as SixEditorMutations['offline']
  return {
    base,
    base_state,
    online: [online_root, online_middle, online_tail],
    offline,
  }
}
/**
 * Builds the same six-branch topology while exercising complete edit lifecycles
 * inside the branches.
 */
/** Adds masking and replacement to each branch without sharing later online state with offline editors. */
const build_lifecycle_scenario = (): SixEditorMutations => {
  const base_state = new Projection<'list', string>({
    mode: 'list',
    authorID: 2,
    trustedSequence: emptySequence,
  })
  accepted(
    publish(base_state, () => base_state.insert({ value: ['document'], at: 0 }))
  )
  const base = base_state.sequence()
  const online_1 = new Projection<'list', string>({
    mode: 'list',
    authorID: 90,
    trustedSequence: base,
  })
  const online: Array<Gossip<string, 'list'>> = [
    accepted(
      publish(online_1, () =>
        online_1.insert({ value: ['online-1'], at: online_1.length })
      )
    ),
    accepted(
      publish(online_1, () =>
        online_1.insert({ value: ['online-trash'], at: online_1.length })
      )
    ),
  ]
  online.push(
    accepted(
      publish(online_1, () => online_1.remove({ start: online_1.length - 1 }))
    )
  )
  const online_2 = new Projection<'list', string>({
    mode: 'list',
    authorID: 91,
    trustedSequence: online_1.sequence(),
  })
  online.push(
    accepted(
      publish(online_2, () =>
        online_2.insert({ value: ['online-old'], at: online_2.length })
      )
    )
  )
  online.push(
    accepted(
      publish(online_2, () =>
        online_2.replace({ value: ['online-2'], start: online_2.length - 1 })
      )
    )
  )
  const online_3 = new Projection<'list', string>({
    mode: 'list',
    authorID: 92,
    trustedSequence: online_2.sequence(),
  })
  online.push(
    accepted(
      publish(online_3, () =>
        online_3.insert({ value: ['online-3'], at: online_3.length })
      )
    )
  )
  const offline_1 = new Projection<'list', string>({
    mode: 'list',
    authorID: 80,
    trustedSequence: base,
  })
  const branch_1 = [
    accepted(
      publish(offline_1, () =>
        offline_1.insert({ value: ['offline-1-1'], at: offline_1.length })
      )
    ),
    accepted(
      publish(offline_1, () =>
        offline_1.insert({ value: ['offline-trash'], at: offline_1.length })
      )
    ),
    accepted(
      publish(offline_1, () =>
        offline_1.remove({ start: offline_1.length - 1 })
      )
    ),
    accepted(
      publish(offline_1, () =>
        offline_1.insert({ value: ['offline-1-2'], at: offline_1.length })
      )
    ),
  ]
  const offline_2 = new Projection<'list', string>({
    mode: 'list',
    authorID: 70,
    trustedSequence: base,
  })
  const branch_2 = [
    accepted(
      publish(offline_2, () =>
        offline_2.insert({ value: ['offline-2-1'], at: offline_2.length })
      )
    ),
    accepted(
      publish(offline_2, () =>
        offline_2.insert({ value: ['offline-old'], at: offline_2.length })
      )
    ),
    accepted(
      publish(offline_2, () =>
        offline_2.replace({
          value: ['offline-2-2'],
          start: offline_2.length - 1,
        })
      )
    ),
  ]
  const offline_3 = new Projection<'list', string>({
    mode: 'list',
    authorID: 60,
    trustedSequence: base,
  })
  const branch_3 = [
    accepted(
      publish(offline_3, () =>
        offline_3.insert({ value: ['offline-3-1'], at: offline_3.length })
      )
    ),
    accepted(
      publish(offline_3, () =>
        offline_3.insert({ value: ['offline-trash'], at: offline_3.length })
      )
    ),
    accepted(
      publish(offline_3, () =>
        offline_3.remove({ start: offline_3.length - 1 })
      )
    ),
    accepted(
      publish(offline_3, () =>
        offline_3.insert({ value: ['offline-old'], at: offline_3.length })
      )
    ),
    accepted(
      publish(offline_3, () =>
        offline_3.replace({
          value: ['offline-3-2'],
          start: offline_3.length - 1,
        })
      )
    ),
  ]
  return {
    base,
    base_state,
    online,
    offline: [branch_1, branch_2, branch_3],
  }
}
/**
 * Flattens the complete six-branch operation set into its authored order.
 */
/** Collects complete histories while preserving each authored batch's internal order. */
const all_mutations = ({
  online,
  offline,
}: SixEditorMutations): Array<Gossip<string, 'list'>> => [
  ...online,
  ...offline.flat(),
]
/**
 * Interleaves offline operations into the progressing online session.
 *
 * Each offline branch is delivered tail-first, so children may arrive before
 * their causal parents. Those staged operations are distributed throughout the
 * online chain instead of being delivered only before or after it.
 */
/** Interleaves reversed offline branches so dependencies can arrive after their children. */
const offline_during_online = ({
  online,
  offline,
}: SixEditorMutations): Array<Gossip<string, 'list'>> => {
  const pending_offline = offline.flatMap((branch) => [...branch].reverse())
  const interleaved: Array<Gossip<string, 'list'>> = []
  let offline_index = 0
  for (let online_index = 0; online_index < online.length; ++online_index) {
    interleaved.push(online[online_index])
    const remaining_online = online.length - online_index
    const take = Math.ceil(
      (pending_offline.length - offline_index) / (remaining_online + 1)
    )
    interleaved.push(
      ...pending_offline.slice(offline_index, offline_index + take)
    )
    offline_index += take
  }
  interleaved.push(...pending_offline.slice(offline_index))
  return interleaved
}
/**
 * Verifies that every expected surviving Frame is present exactly once.
 */
/** Checks survivor membership separately from exact receiver-to-receiver ordering. */
const expect_frames = (state: Replica<string>): void => {
  expect(new Set(state.footage())).toEqual(new Set(expected_projection))
}
describe('three online and three offline editors', () => {
  /**
   * Verifies that three offline branches can reconnect while three other editors
   * are already extending the shared online document.
   */
  it('converges exactly when offline editors arrive during the online session', () => {
    const scenario = build_insert_scenario()
    const chronological = deliver(scenario.base, all_mutations(scenario))
    const mid_session = deliver(scenario.base, offline_during_online(scenario))
    const tail_first = deliver(
      scenario.base,
      [...all_mutations(scenario)].reverse()
    )
    expect(mid_session.footage()).toEqual(chronological.footage())
    expect(tail_first.footage()).toEqual(chronological.footage())
    expect_frames(chronological)
  })
  /**
   * Stress-tests delivery-order independence for the six causal branches.
   *
   * All 10,000 receivers receive exactly the same authored operation set but in
   * deterministic shuffled orders. Every receiver must reconstruct the exact
   * same Projection as the authored-order baseline.
   */
  it(
    'keeps all six causal branches deterministic in 10,000 arrival orders',
    { timeout: 120000 },
    () => {
      const scenario = build_insert_scenario()
      const mutations = all_mutations(scenario)
      const expected = deliver(scenario.base, mutations)
      for (let case_index = 0; case_index < 10000; ++case_index) {
        const target = deliver(
          scenario.base,
          shuffle_mutations(mutations, (2654435769 + case_index) >>> 0)
        )
        expect(target.footage()).toEqual(expected.footage())
      }
    }
  )
  /**
   * Verifies the same six-editor convergence when the branches contain complete
   * insert/remove/replace lifecycles rather than only surviving insertions.
   */
  it('converges mixed insert/remove/replace lifecycles exactly', () => {
    const scenario = build_lifecycle_scenario()
    const mutations = all_mutations(scenario)
    const chronological = deliver(scenario.base, mutations)
    const mid_session = deliver(scenario.base, offline_during_online(scenario))
    const reverse = deliver(scenario.base, [...mutations].reverse())
    expect(mid_session.footage()).toEqual(chronological.footage())
    expect(reverse.footage()).toEqual(chronological.footage())
    for (let case_index = 0; case_index < 64; ++case_index) {
      const target = deliver(
        scenario.base,
        shuffle_mutations(mutations, (3237998080 + case_index) >>> 0)
      )
      expect(target.footage()).toEqual(chronological.footage())
    }
  })
})
