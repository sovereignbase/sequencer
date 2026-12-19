import { serialize } from 'node:v8'
import type { Sequence } from '../../dist/index.js'
import type {
  MemoryResult,
  ProcessMemoryResult,
  StorageResult,
} from './types.ts'

/**
 * Measures exported metadata and Footage array slots separately from the live runtime.
 * @param sequence Retained metadata and Footage after export compaction.
 * @param stripCount Workload grouping or retained positive-root count, as selected by the suite.
 * @param frameCount Visible Frame count used as the report denominator.
 * @returns Metadata and array-slot estimates, plus actual V8 serialization size.
 */
export function measureSpace(
  sequence: Sequence<number, 'list' | 'text'>,
  stripCount: number,
  frameCount: number
): {
  memory: MemoryResult
  storage: StorageResult
} {
  const ratio = (bytes: number, units: number) =>
    units === 0 ? null : bytes / units
  // This is a comparable representation estimate, not V8 numeric-array storage
  // accounting, native arena allocation, or the size of objects referenced by Footage.
  const cuesBytes = sequence[1].byteLength
  const javascriptFootageSlotBytes =
    sequence[2].length * (typeof sequence[2] === 'string' ? 2 : 8)
  const bytes = cuesBytes + javascriptFootageSlotBytes
  const sequenceBytes = serialize(sequence).byteLength
  return {
    memory: {
      bytes,
      bytesPerStrip: ratio(bytes, stripCount),
      bytesPerFrame: ratio(bytes, frameCount),
      measurement: 'estimated-sequence-cues-plus-js-footage-slots',
      cuesBytes,
      javascriptFootageSlotBytes,
    },
    storage: {
      serialization: 'node:v8.serialize',
      sequenceBytes,
      bytesPerStrip: ratio(sequenceBytes, stripCount),
      bytesPerFrame: ratio(sequenceBytes, frameCount),
    },
  }
}

/** Captures the shared Node process, including fixtures, results and every Projection. */
export function measureProcessMemory(): ProcessMemoryResult {
  const memory = process.memoryUsage()
  return {
    scope: 'shared-process-not-attributable-to-one-replica',
    rssBytes: memory.rss,
    heapTotalBytes: memory.heapTotal,
    heapUsedBytes: memory.heapUsed,
    externalBytes: memory.external,
    arrayBufferBytes: memory.arrayBuffers,
  }
}
