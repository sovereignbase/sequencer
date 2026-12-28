/** Benchmark entry retains diagnostics alongside the same public Projection implementation. */
import { getMemoryEstimate } from '../../src/typescript/runtime/client.js'
import type { RuntimeMemoryResult } from './types.ts'
export { Projection } from '../../src/typescript/class.js'
export { getCausalEntryAmount } from '../../src/typescript/runtime/client.js'

/** Samples native allocation and array slots; text comparisons also include code units. */
export const measureRuntimeMemory = (
  includeText = false
): RuntimeMemoryResult => {
  const { bytes, javascriptBytes, wasmBytes } = getMemoryEstimate(includeText)
  return {
    scope: 'single-instance-runtime',
    measurement: includeText
      ? 'wasm-live-allocation-plus-js-slots-and-text'
      : 'wasm-live-allocation-plus-js-slots',
    javascriptSlotBytes: 8,
    bytes,
    wasmBytes,
    javascriptBytes,
  }
}

/** Native allocations and array slots, excluding referenced payload contents and unused pages. */
export const measureAllocatedMemory = (): number => measureRuntimeMemory().bytes
