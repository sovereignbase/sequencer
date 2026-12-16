import module from '../wasm/index.js'

/** Borrowed native view; standalone checks may replace it without committing anything. */
export let preparation = 0

/** Copies Cues once. The native preparation owns all decoded records. */
export function prepare(
  kind: number,
  mode: number,
  cues: Uint8Array,
  extent = 0,
  payloads = 0
): number {
  const packed = kind === 1 && cues[0] === 255 && cues[1] >= 4 && cues[1] <= 9
  const annotated = packed && cues[1] >= 8
  const header = kind === 3 ? 1 : packed ? (annotated ? 6 : 4) : 3
  const count = header + Math.ceil(cues.length / 4)
  const pointer = module._runtime_reserve(count),
    base = pointer >>> 2
  const heap = module.HEAPU32
  if (kind === 3) heap[base] = cues.length
  else {
    heap[base] =
      kind === 2
        ? 6
        : packed
          ? mode === 1
            ? annotated
              ? 12
              : 8
            : annotated
              ? 11
              : 7
          : mode === 1
            ? 5
            : 4
    heap[base + 1] = cues.length
    heap[base + 2] = kind === 2 ? 0 : 1
    if (packed) heap[base + 3] = extent
    if (annotated) {
      heap[base + 4] = 0
      heap[base + 5] = payloads
    }
  }
  void module.HEAPU8.set(cues, pointer + header * 4)
  const result = module._runtime_prepare(kind, mode, pointer, count, payloads)
  preparation = result >>> 2
  return preparation
}
