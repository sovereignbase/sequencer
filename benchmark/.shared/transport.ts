import type { Projection, Mode } from '../../dist/index.js'
import type { Autonymous } from '@sovereignbase/utils'

/** Untimed transport queues, separate from the measured library's storage. */
const channels = new WeakMap<
  object,
  { outgoing: unknown[]; violations: unknown[] }
>()

/** Installs event sinks once, before a timed workload begins. */
export function watch<M extends Mode, F, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
) {
  let channel = channels.get(projection)
  if (!channel) {
    channel = { outgoing: [], violations: [] }
    channels.set(projection, channel)
    const target = channel
    projection.addEventListener('gossip', (event) =>
      target.outgoing.push(event.detail)
    )
    projection.addEventListener('violation', (event) =>
      target.violations.push(event.detail)
    )
  }
  return channel
}
/** Fails a benchmark instead of counting rejected input as a successful no-op. */
export function assertAccepted(projection: object) {
  if (channels.get(projection)?.violations.length)
    throw new Error('Benchmark replication data was rejected')
}
/** Completes bidirectional packet and acknowledgement delivery outside API timings. */
export function synchronize<M extends Mode, F, A, K extends Autonymous>(
  left: Projection<M, F, A, K>,
  right: Projection<M, F, A, K>,
  observe?: (packet: unknown) => void,
  filter?: (packet: unknown) => unknown | undefined
) {
  const a = watch(left),
    b = watch(right)
  while (a.outgoing.length || b.outgoing.length) {
    for (const outgoing of a.outgoing.splice(0)) {
      const packet = filter ? filter(outgoing) : outgoing
      if (packet === undefined) continue
      observe?.(packet)
      right.apply(packet)
    }
    for (const outgoing of b.outgoing.splice(0)) {
      const packet = filter ? filter(outgoing) : outgoing
      if (packet === undefined) continue
      observe?.(packet)
      left.apply(packet)
    }
  }
  assertAccepted(left)
  assertAccepted(right)
}
