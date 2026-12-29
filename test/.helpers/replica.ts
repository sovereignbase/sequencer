import {
  Projection,
  type Gossip,
  type Sequence,
  type Change,
} from '../../src/typescript/class.js'
export { emptySequence } from '../.shared/sequence.ts'

export type Replica<T> = Projection<'list', T>
let author = 10000

/** Authors a shared origin through the public API. */
export function project_seed<T>(values: T[]): Replica<T> {
  const projection = new Projection<'list', T>({
    mode: 'list',
    authorID: author++,
  })
  projection.insert({ value: values, at: 0 })
  return projection
}

/** Captures the Gossip published by the supplied public edit. */
export function publish<T, M extends 'list' | 'text' | 'tuple' = 'list'>(
  projection: Projection<M, T>,
  edit: () => void
): Gossip<T, M> {
  const entries: Gossip<T, M>[number][] = []
  const listener = (event: { detail: Gossip<T, M> }) =>
    entries.push(...event.detail.slice(1))
  projection.addEventListener('gossip', listener)
  try {
    edit()
  } finally {
    projection.removeEventListener('gossip', listener)
  }
  return [projection.id, ...entries] as Gossip<T, M>
}

/** Captures public events during an operation; acknowledgement packets may share one envelope. */
export function observe<T, M extends 'list' | 'text' | 'tuple' = 'list'>(
  projection: Projection<M, T>,
  operation: () => void
) {
  const changes: Change<T, M>[number][] = [],
    gossip: Gossip<T, M>[] = [],
    violations: unknown[] = []
  const change = (event: { detail: Change<T, M> }) =>
      changes.push(...event.detail),
    update = (event: { detail: Gossip<T, M> }) => gossip.push(event.detail),
    violation = (event: { detail: unknown }) => violations.push(event.detail)
  projection.addEventListener('change', change)
  projection.addEventListener('gossip', update)
  projection.addEventListener('violation', violation)
  try {
    operation()
  } finally {
    projection.removeEventListener('change', change)
    projection.removeEventListener('gossip', update)
    projection.removeEventListener('violation', violation)
  }
  return {
    changes,
    gossip: gossip.length
      ? ([
          projection.id,
          ...gossip.flatMap((packet) => packet.slice(1)),
        ] as Gossip<T, M>)
      : undefined,
    violations,
  }
}

/** Replays whole packets and optionally restarts before redelivering their received prefix. */
export function deliver<T>(
  base: Sequence<T, 'list'>,
  mutations: Gossip<T, 'list'>[],
  restartAt?: number
): Replica<T> {
  let projection = new Projection<'list', T>({
    mode: 'list',
    authorID: author++,
    trustedSequence: base,
  })
  for (const [index, packet] of mutations.entries()) {
    projection.apply(packet)
    if (index + 1 === restartAt) {
      const restored = new Projection<'list', T>({
        mode: 'list',
        authorID: author++,
        trustedSequence: projection.sequence(),
      })
      projection.destroy()
      projection = restored
      for (let replay = 0; replay <= index; ++replay)
        projection.apply(mutations[replay])
    }
  }
  return projection
}

/** Permutes complete packets reproducibly without changing their internal operation order. */
export function shuffle_mutations<T>(
  mutations: Gossip<T, 'list'>[],
  seed: number
): Gossip<T, 'list'>[] {
  const shuffled = mutations.slice()
  for (let index = shuffled.length - 1; index > 0; --index) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const other = seed % (index + 1)
    ;[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
  }
  return shuffled
}
