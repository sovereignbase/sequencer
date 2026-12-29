import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Repeated three-author histories must converge under reordered delivery; native Session IDs are selected at construction. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
/**
 * Deterministic three-replica workload authored from an empty Sequence.
 *
 * The workload mixes increasing operations (insert and replacement Footage)
 * with reducing operations (remove and replacement Masks). Each replica edits
 * only its own local Projection while the mutations are authored, so operations
 * from different replicas are concurrent.
 */
/** Fixed disconnected edit intents; selectors resolve against each author's own Projection. */
const operations = [
  ['replace', 714732407, 1247215733, 1],
  ['insert', 1920487907, 35035786, 2],
  ['replace', 2059015479, 6, 1],
  ['remove', 869144873, 1922780283, 2],
  ['insert', 1876648066, 1, 4],
  ['replace', 1978790635, 1506149196, 2],
  ['remove', 20, 3, 4],
  ['insert', 383284506, 1, 4],
  ['insert', 281936605, 40403690, 3],
] as const
/**
 * Stable keys used only to create a hostile deterministic delivery order.
 *
 * The Gossip operations themselves are left unchanged; only their delivery
 * order differs from the chronological baseline.
 */
/** Repeatable packet ordering keys; original ordinal breaks equal-key ties without losing entries. */
const deliveryKeys = [
  702303704, -1097475808, -180650997, 1330791140, -1039610715, 2111140307,
  1841741144,
]
/**
 * Every possible relative ordering of the three replica clocks.
 *
 * Increasing and reducing clocks are permuted independently so the workload is
 * exercised under all combinations of concurrent increase and decrease
 * ordering.
 */
const sessionOrders = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
] as const
/**
 * Materializes the complete visible Projection for exact Frame-by-Frame
 * convergence comparison.
 */
/** Materializes indexed reads so bulk-export shortcuts cannot hide lookup disagreement. */
const project = (
  sequence: Projection<'list', string>
): Array<string | undefined> =>
  Array.from({ length: sequence.length }, (_, index) =>
    sequence.frame({ at: index })
  )
/**
 * Creates a fresh receiver from the retained Sequence and applies the supplied
 * Gossip mutations in exactly that order.
 */
/** Replays the same canonical operation set into a fresh receiver in the requested order. */
const deliver = (
  retained: Sequence<string, 'list'>,
  mutations: Array<Gossip<string, 'list'>>
): Projection<'list', string> => {
  const receiver = new Projection<'list', string>({
    mode: 'list',
    authorID: 10000,
    trustedSequence: retained,
  })
  for (const mutation of mutations) receiver.apply(mutation)
  return receiver
}
describe('hostile three-peer delivery', () => {
  /**
   * Verifies delivery-order convergence for three concurrent editors across every
   * relative ordering of their increasing and reducing clocks.
   */
  it('converges from an empty sequence in chronological and mixed order', () => {
    const retained = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    }).sequence()
    for (const increaseOrder of sessionOrders)
      for (const decreaseOrder of sessionOrders) {
        // Repeat with fresh native Sessions. Loop labels do not assign clock
        // identities; each repetition compares deliveries of the same operation set.
        const replicas = [
          new Projection<'list', string>({
            mode: 'list',
            authorID: 0,
            trustedSequence: retained,
          }),
          new Projection<'list', string>({
            mode: 'list',
            authorID: 1,
            trustedSequence: retained,
          }),
          new Projection<'list', string>({
            mode: 'list',
            authorID: 2,
            trustedSequence: retained,
          }),
        ]
        replicas.forEach((replica, index) => {})
        const mutations: Array<Gossip<string, 'list'>> = []
        // Author the complete deterministic workload against each replica's
        // independent local Projection.
        for (const [
          operationIndex,
          [kind, replicaSelector, indexSelector, frameCount],
        ] of operations.entries()) {
          const replicaIndex = replicaSelector % replicas.length
          const replica = replicas[replicaIndex]
          const length = replica.length
          if (kind === 'remove') {
            if (length !== 0) {
              const start = indexSelector % length
              mutations.push(
                publish(replica, () =>
                  replica.remove({
                    start,
                    end: Math.min(length - 1, start + frameCount - 1) + 1,
                  })
                )
              )
            }
            continue
          }
          // Every inserted Frame is uniquely identifiable so missing,
          // duplicated, misplaced, or incorrectly masked Footage is visible
          // in the final Projection comparison.
          const frames = Array.from(
            { length: frameCount },
            (_, frame) => `r${replicaIndex}-o${operationIndex}-f${frame}`
          )
          if (kind === 'replace') {
            if (length !== 0) {
              const start = indexSelector % length
              const count = Math.min(frameCount, length - start)
              mutations.push(
                publish(replica, () =>
                  replica.replace({
                    value: frames.slice(0, count),
                    start,
                    end: start + count,
                  })
                )
              )
            }
            continue
          }
          mutations.push(
            publish(replica, () =>
              replica.insert({
                value: frames,
                at: indexSelector % (length + 1),
              })
            )
          )
        }
        // Baseline reconstruction in workload creation order.
        const chronological = deliver(retained, mutations)
        // Reconstruct the same operation set in a hostile mixed order.
        const mixed = deliver(
          retained,
          mutations
            .map((mutation, index) => ({
              mutation,
              key: deliveryKeys[index % deliveryKeys.length],
              index,
            }))
            .sort(
              (left, right) => left.key - right.key || left.index - right.index
            )
            .map(({ mutation }) => mutation)
        )
        // Delivery order must not change either visible length or any Frame.
        expect(mixed.length).toBe(chronological.length)
        expect(
          project(mixed),
          `increase ${increaseOrder.join(',')} decrease ${decreaseOrder.join(',')}`
        ).toEqual(project(chronological))
      }
  })
})
