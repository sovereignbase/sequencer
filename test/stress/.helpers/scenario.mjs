/** Executes one generated history inside an interruptible Worker. */
import { parentPort, workerData as scenario } from 'node:worker_threads'
import { Projection } from '../../../dist/index.js'
import { checkSanitizers } from '../../.runWith/check.ts'

const owned = [],
  mode = scenario.mode
let author = 10000,
  operationIndex = -1,
  result
function project(authorID, trustedSequence) {
  const projection = new Projection({ mode, authorID, trustedSequence })
  owned.push(projection)
  projection.addEventListener('violation', () => {
    throw new Error('Generated valid input was rejected')
  })
  return projection
}
function signature(projection) {
  return mode === 'map'
    ? JSON.stringify(
        projection
          .footage({ withAttachments: true })
          .sort((a, b) => a[0] - b[0])
      )
    : JSON.stringify([projection.length, projection.footage()])
}
function deliver(base, packets, restartAt) {
  let projection = project(author++, base)
  for (const [index, packet] of packets.entries()) {
    projection.apply(packet)
    projection.apply(packet)
    if (index + 1 === restartAt) {
      const restored = project(author++, projection.sequence())
      projection.destroy()
      projection = restored
      for (let replay = 0; replay <= index; ++replay)
        projection.apply(packets[replay])
    }
  }
  return projection
}
try {
  const getRandomValues = crypto.getRandomValues
  let base
  try {
    crypto.getRandomValues = (array) => {
      array[0] = scenario.native_seed
      return array
    }
    base = project(1)
  } finally {
    crypto.getRandomValues = getRandomValues
  }
  if (scenario.base_frame_count) {
    const values = Array.from(
      { length: scenario.base_frame_count },
      (_, index) => `base-${index}`
    )
    if (mode === 'map')
      for (const [key, value] of values.entries())
        base.insert({ value, at: key })
    else
      base.insert({
        value: mode === 'text' ? values.join('') : values,
        at: mode === 'value' ? undefined : 0,
      })
  }
  const seed = base.sequence(),
    replicas = Array.from({ length: scenario.replica_count }, (_, index) =>
      project(100 + index, seed)
    )
  for (const replica of replicas) base.merge(replica.sequence())
  const retained = base.sequence()
  for (const replica of replicas) replica.merge(retained)
  const mutations = []
  for (const replica of replicas)
    replica.addEventListener('gossip', (event) => mutations.push(event.detail))
  for (
    operationIndex = 0;
    operationIndex < scenario.operations.length;
    ++operationIndex
  ) {
    const operation = scenario.operations[operationIndex],
      replicaIndex = operation.replica_selector % replicas.length,
      projection = replicas[replicaIndex],
      size = projection.length,
      value = `r${replicaIndex}-o${operationIndex}`
    if (mode === 'map' || mode === 'value') {
      const at = mode === 'map' ? operation.index_selector % 8 : undefined
      if (operation.kind === 'remove') projection.remove({ start: at })
      else projection.replace({ value, start: at })
      continue
    }
    if (operation.kind === 'remove' && !size) continue
    const at =
        operation.index_selector %
        (size + (operation.kind === 'insert' ? 1 : 0)),
      end = Math.min(size, at + operation.frame_count),
      input =
        mode === 'text'
          ? value
          : Array.from(
              { length: operation.frame_count },
              (_, frame) => `${value}-f${frame}`
            )
    if (operation.kind === 'remove') projection.remove({ start: at, end })
    else if (operation.kind === 'replace' && size)
      projection.replace({ value: input, start: at, end })
    else projection.insert({ value: input, at: Number.isNaN(at) ? 0 : at })
  }
  const ordered = deliver(retained, mutations),
    expected = signature(ordered),
    keyed = mutations
      .map((packet, index) => ({
        packet,
        index,
        key: scenario.delivery_keys[index % scenario.delivery_keys.length],
      }))
      .sort((a, b) => a.key - b.key || a.index - b.index)
      .map(({ packet }) => packet)
  for (const packets of [keyed, mutations.slice().reverse()]) {
    const target = deliver(retained, packets, Math.floor(packets.length / 2)),
      actual = signature(target)
    if (actual !== expected)
      throw new Error(
        `expected=${expected}; actual=${actual}; scenario=${JSON.stringify(scenario)}`
      )
  }
  result = { ok: true }
} catch (error) {
  result = {
    ok: false,
    message: `operation ${operationIndex}: ${error instanceof Error ? error.stack : String(error)}`,
  }
} finally {
  try {
    for (const projection of owned) projection.destroy()
    checkSanitizers()
  } catch (error) {
    result = {
      ok: false,
      message: error instanceof Error ? error.stack : String(error),
    }
  }
}
parentPort.postMessage(result)
