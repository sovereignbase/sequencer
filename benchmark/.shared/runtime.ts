/** Isolated benchmark runtimes use the same public implementation and independent WASM allocations. */
import { fileURLToPath } from 'node:url'
import { build } from 'tsdown'
import type { Projection as PublicProjection } from '../../dist/index.js'
import type { Mode } from '../../dist/index.js'
import type { RuntimeMemoryResult } from './types.ts'

type Library = {
  Projection: typeof PublicProjection
  measureRuntimeMemory: (includeText?: boolean) => RuntimeMemoryResult
  measureAllocatedMemory: () => number
  getCausalEntryAmount: () => number
}

const built = await build({
  config: false,
  entry: fileURLToPath(new URL('./library.ts', import.meta.url)),
  format: 'iife',
  globalName: 'SequencerBenchmark',
  platform: 'neutral',
  deps: { alwaysBundle: [/.*/] },
  target: 'es2024',
  dts: false,
  write: false,
  clean: false,
  logLevel: 'silent',
})
const chunk = built.bundles[0].chunks.find(
  (chunk) => chunk.type === 'chunk' && chunk.isEntry
)
if (chunk?.type !== 'chunk') throw new Error('Missing benchmark library bundle')
// Evaluate only our generated bundle. A factory avoids retaining old WASM instances
// in Node's module cache when a measured run or fixture is replaced.
const createLibrary = new Function(
  chunk.code + '\nreturn SequencerBenchmark;'
) as () => Library

/** Public API constructor for the measured instance. */
export let Projection: typeof PublicProjection
export type Projection<
  M extends Mode = Mode,
  F = unknown,
  A = never,
> = PublicProjection<M, F, A>
/** Peer and temporary constructor measurements have independent native allocation. */
export let PeerProjection: typeof PublicProjection
/** Samples the measured instance's runtime, excluding its peer. */
export let measureRuntimeMemory: (includeText?: boolean) => RuntimeMemoryResult
/** Live allocation estimate used to distinguish small instances from the shared memory floor. */
export let measureAllocatedMemory: () => number
export let getCausalEntryAmount: () => number

/** Starts an independent measurement without retaining earlier native high-water capacity. */
export function resetRuntime(): void {
  globalThis.__sequencerSanitizers?.check?.()
  const primary = createLibrary()
  const peer = createLibrary()
  Projection = primary.Projection
  PeerProjection = peer.Projection
  measureRuntimeMemory = primary.measureRuntimeMemory
  measureAllocatedMemory = primary.measureAllocatedMemory
  getCausalEntryAmount = primary.getCausalEntryAmount
}
resetRuntime()

/** Samples one hydrated owner without cooling the measured singleton or retaining its high-water buffers. */
export function measureSnapshotMemory(
  mode: Mode,
  trustedSequence: unknown,
  capacity?: number
): RuntimeMemoryResult {
  const library = createLibrary()
  const owner = new library.Projection({
    mode,
    authorID: 1,
    trustedSequence,
    ...(mode === 'tuple' ? { maxLength: capacity } : {}),
  })
  try {
    return library.measureRuntimeMemory(mode === 'text')
  } finally {
    owner.destroy()
    globalThis.__sequencerSanitizers?.check?.()
  }
}
