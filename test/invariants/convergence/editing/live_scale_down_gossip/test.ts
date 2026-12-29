import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Two live peers must retain indexed-read equivalence while a fragmented workload shrinks to empty. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
import {
  deriveSeed,
  Random,
  seedFromString,
  StripIndex,
} from '../../../../../benchmark/.shared/support.ts'
type Runtime = {
  state: Projection<'list', number>
  peer: Projection<'list', number>
  strips: StripIndex
  random: Random
  nextId: number
}
/**
 * Verifies that both continuously running peers expose exactly the same
 * Projection.
 *
 * Internal fragmentation, gate position, and jump caches may differ between
 * the local mutation path and remote apply path. Only the visible Projection
 * must remain identical.
 */
const expectLivePeers = (runtime: Runtime): void => {
  expect(runtime.peer.length).toBe(runtime.state.length)
  expect(
    Array.from({ length: runtime.peer.length }, (_, index) =>
      runtime.peer.frame({ at: index })
    )
  ).toEqual(
    Array.from({ length: runtime.state.length }, (_, index) =>
      runtime.state.frame({ at: index })
    )
  )
}
/**
 * Delivers one locally authored Gossip update immediately to the other peer,
 * returns any acknowledgement to its author, and verifies every visible
 * Projection position before the next mutation.
 */
const gossip = (
  runtime: Runtime,
  author: Projection<'list', number>,
  receiver: Projection<'list', number>,
  delta: Gossip<number, 'list'>
): void => {
  const acknowledgements = observe(receiver, () => receiver.apply(delta)).gossip
  if (acknowledgements) author.apply(acknowledgements)
  expectLivePeers(runtime)
}
/**
 * Creates uniquely identifiable replacement Footage of the requested length.
 */
const replacement = (runtime: Runtime, length: number): Array<number> =>
  new Array<number>(length).fill(runtime.nextId++)
/**
 * Inserts one complete logical Strip at the selected Strip boundary and updates
 * the independent visible Strip index.
 */
const insertAt = (runtime: Runtime, stripIndex: number): void => {
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const id = runtime.nextId++
  const length = runtime.random.inclusive(1, 100)
  const values = new Array<number>(length).fill(id)
  gossip(
    runtime,
    runtime.state,
    runtime.peer,
    publish(runtime.state, () =>
      runtime.state.insert({ value: values, at: frameIndex })
    )
  )
  runtime.strips.insert(stripIndex, { id, length })
}
/**
 * Removes one complete logical Strip and updates the independent Strip index.
 */
const removeAt = (runtime: Runtime, stripIndex: number): void => {
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const strip = runtime.strips.at(stripIndex)
  gossip(
    runtime,
    runtime.state,
    runtime.peer,
    publish(runtime.state, () =>
      runtime.state.remove({
        start: frameIndex,
        end: frameIndex + strip.length,
      })
    )
  )
  runtime.strips.remove(stripIndex)
}
/**
 * Exercises the primary peer against the current visible Strip layout.
 *
 * Each round performs a lookup, replaces one complete logical Strip, removes
 * another complete Strip, and inserts a new Strip at a random boundary.
 */
const primaryWorkload = (runtime: Runtime): void => {
  runtime.state.frame({ at: runtime.random.integer(runtime.strips.frameCount) })
  let stripIndex = runtime.random.integer(runtime.strips.count)
  let frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  let strip = runtime.strips.at(stripIndex)
  let values = replacement(runtime, strip.length)
  gossip(
    runtime,
    runtime.state,
    runtime.peer,
    publish(runtime.state, () =>
      runtime.state.replace({
        value: values,
        start: frameIndex,
        end: frameIndex + strip.length,
      })
    )
  )
  runtime.strips.replace(stripIndex, {
    id: values[0],
    length: values.length,
  })
  removeAt(runtime, runtime.random.integer(runtime.strips.count))
  insertAt(runtime, runtime.random.integer(runtime.strips.count + 1))
}
/**
 * Authors one complete-Strip replacement from the opposite peer.
 *
 * This ensures convergence is exercised in both mutation directions rather
 * than only through primary-local edits.
 */
const peerReplacement = (runtime: Runtime): void => {
  const stripIndex = runtime.random.integer(runtime.strips.count)
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const strip = runtime.strips.at(stripIndex)
  const values = replacement(runtime, strip.length)
  gossip(
    runtime,
    runtime.peer,
    runtime.state,
    publish(runtime.peer, () =>
      runtime.peer.replace({
        value: values,
        start: frameIndex,
        end: frameIndex + strip.length,
      })
    )
  )
  runtime.strips.replace(stripIndex, {
    id: values[0],
    length: values.length,
  })
}
describe('live scale-down gossip', () => {
  /**
   * Verifies live Projection equivalence while a heavily edited document is
   * gradually reduced back to an empty Projection.
   */
  it('keeps every projection position converged while shrinking', () => {
    const state = new Projection<'list', number>({
      mode: 'list',
      authorID: 3,
      trustedSequence: emptySequence,
    })
    const peer = new Projection<'list', number>({
      mode: 'list',
      authorID: 4,
      trustedSequence: emptySequence,
    })
    // Give reducing operations authored by each peer distinct identities.
    const runtime: Runtime = {
      state,
      peer,
      strips: new StripIndex(),
      random: new Random(
        deriveSeed(seedFromString('sequencer-lifecycle-v1'), 'warmup')
      ),
      nextId: 1,
    }
    /**
     * Build and repeatedly mutate a non-trivial live Projection before
     * beginning the scale-down phase.
     */
    for (let step = 0; step < 8; ++step) {
      const tail = runtime.strips.count % 2 === 0
      insertAt(runtime, tail ? runtime.strips.count : 0)
      primaryWorkload(runtime)
      peerReplacement(runtime)
    }
    /**
     * Continue normal editing while removing one complete logical Strip per
     * round from alternating ends until the visible Projection is empty.
     */
    while (runtime.strips.count > 0) {
      primaryWorkload(runtime)
      const head = runtime.strips.count % 2 === 0
      removeAt(runtime, head ? 0 : runtime.strips.count - 1)
      if (runtime.strips.count > 0) peerReplacement(runtime)
    }
  })
})
