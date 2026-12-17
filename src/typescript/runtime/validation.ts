import type { Projection } from '../class.js'
import type {
  Acknowledgement,
  Insertion,
  Mode,
  Sequence,
} from '../types/type.js'
import module from '../wasm/index.js'

/** Checks Cues and application values without applying the Insertion. */
export function isInsertion<F, M extends Mode, A>(
  data: unknown,
  projection: Projection<F, M, A>
): data is Insertion<F, M, A> {
  return judge(data, projection, false)
}

/** Checks a complete encoded acknowledgement frontier. */
export function isAcknowledgement(data: unknown): data is Acknowledgement {
  return data instanceof Uint8Array && prepare(2, 0, data) !== 0
}

/** Checks a Sequence's identifier, Cues and application values without merging it. */
export function isSequence<F, M extends Mode, A>(
  data: unknown,
  projection: Projection<F, M, A>
): data is Sequence<F, M, A> {
  return judge(data, projection, true)
}

/** Borrowed native view; standalone checks may replace it without committing anything. */
let preparation = 0

/** Copies Cues once. The native preparation owns all decoded records. */
function prepare(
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

function judge<F, M extends Mode, A>(
  data: unknown,
  projection: Projection<F, M, A>,
  snapshot: boolean
): boolean {
  try {
    if (!Array.isArray(data)) return false
    const offset = snapshot ? 1 : 0
    if (snapshot && data[0] !== projection.id) return false
    if (data.length < (snapshot ? 3 : 1) || data.length > offset + 3)
      return false
    const cues = data[offset],
      source = data[offset + 1],
      attachment = data[offset + 2]
    if (!(cues instanceof Uint8Array)) return false
    const mode =
      projection.mode === 'tuple' ? 2 : projection.mode === 'text' ? 1 : 0
    if (mode === 2 && data.length > offset + 2) return false
    if (source !== undefined || snapshot) {
      if (mode === 1 ? typeof source !== 'string' : !Array.isArray(source))
        return false
    }
    const pooled = snapshot || (cues[0] === 255 && cues[1] >= 8 && cues[1] <= 9)
    if (pooled && attachment !== undefined && !Array.isArray(attachment))
      return false
    const view = prepare(
      snapshot ? 3 : 1,
      mode,
      cues,
      source?.length ?? 0,
      pooled ? (attachment?.length ?? 0) : 0
    )
    if (!view) return false
    const generation = module.HEAPU32[view]
    const footageValidator = projection.isValidFootage
    if (source !== undefined) {
      if (mode === 2) {
        // Native records retain stable indices and offsets; no second Cues reader is needed.
        const pointer = module.HEAPU32[view + 1] >>> 2
        const count = module.HEAPU32[view + 2]
        let extent = 0
        for (let at = pointer, end = at + count * 9; at < end; at += 9) {
          const heap = module.HEAPU32
          if (heap[at + 5] !== 1) continue
          ++extent
          const frame = source[heap[at + 7]]
          if (
            footageValidator &&
            frame !== undefined &&
            !(
              footageValidator as (
                index: number,
                value: unknown,
                owner: unknown
              ) => boolean
            )(heap[at + 2], frame, projection)
          )
            return false
          if (module.HEAPU32[view] !== generation) return false
        }
        if (source.length > extent) return false
      } else if (footageValidator) {
        for (let at = 0; at < source.length; ++at) {
          const frame = source[at]
          if (
            frame !== undefined &&
            !(footageValidator as (value: unknown, owner: unknown) => boolean)(
              frame,
              projection
            )
          )
            return false
          if (module.HEAPU32[view] !== generation) return false
        }
      }
    }
    const attachmentValidator = projection.attachmentConfig?.validator
    if (attachmentValidator && attachment !== undefined) {
      if (pooled) {
        for (const value of attachment) {
          if (value !== undefined && !attachmentValidator(value, projection))
            return false
          if (module.HEAPU32[view] !== generation) return false
        }
      } else if (!attachmentValidator(attachment, projection)) return false
    }
    return module.HEAPU32[view] === generation && preparation === view
  } catch {
    return false
  }
}
