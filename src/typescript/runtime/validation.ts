import type { Projection } from '../class.js'
import type { Acknowledgement, Insertion, Sequence } from '../types/data.js'
import type { Mode } from '../types/parameters.js'
import type { Autonymous } from '@sovereignbase/utils'
import module from '../wasm/index.js'

/** Reads the view's internal size without invoking application properties. */
const typedArrayByteLength = Object.getOwnPropertyDescriptor(
  Object.getPrototypeOf(Uint8Array.prototype),
  'byteLength'
)!.get!

/** Borrowed native view; standalone checks may replace it without committing anything. */
export let preparation = 0
/** Opaque input retained only until the prepared operation is consumed or replaced. */
export const incoming: {
  footage: unknown
  attachments: unknown
  packed: boolean
  values: unknown[]
} = {
  footage: undefined,
  attachments: undefined,
  packed: false,
  values: [],
}
export const domains = {
  list: 0,
  text: 1,
  tuple: 2,
  map: 3,
  value: 4,
} as const

/** Checks Cues and application values without applying the Insertion. */
export function isInsertion<F, M extends Mode, A, K extends Autonymous>(
  data: unknown,
  projection: Projection<M, F, A, K>
): data is Insertion<F, M, A, K> {
  return judge(data, projection, false)
}
/** Checks a complete encoded acknowledgement frontier. */
export function isAcknowledgement(data: unknown): data is Acknowledgement {
  incoming.values.length = 0
  incoming.footage = incoming.attachments = undefined
  return (
    ArrayBuffer.isView(data) &&
    data instanceof Uint8Array &&
    prepare(2, 0, data) !== 0
  )
}
/** Checks a Sequence's identifier, Cues and application values without merging it. */
export function isSequence<F, M extends Mode, A, K extends Autonymous>(
  data: unknown,
  projection: Projection<M, F, A, K>
): data is Sequence<F, M, A, K> {
  return judge(data, projection, true)
}
/** Copies Cues once. The native preparation owns all decoded records. */
function prepare(
  kind: number,
  mode: number,
  cues: Uint8Array,
  extent = 0,
  payloads = 0
): number {
  let length: number
  try {
    length = typedArrayByteLength.call(cues)
  } catch {
    return 0
  }
  if (!length) return 0
  const packed = kind === 1 && cues[0] === 255 && cues[1] >= 4 && cues[1] <= 9
  const annotated = packed && cues[1] >= 8
  const header = kind === 3 ? 1 : packed ? (annotated ? 6 : 4) : 3
  const count = header + Math.ceil(length / 4)
  const pointer = module._runtime_reserve(count),
    base = pointer >>> 2
  const heap = module.HEAPU32
  if (kind === 3) heap[base] = length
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
    heap[base + 1] = length
    heap[base + 2] = kind === 2 ? 0 : 1
    if (packed) heap[base + 3] = extent
    if (annotated) {
      heap[base + 4] = 0
      heap[base + 5] = payloads
    }
  }
  module.HEAPU8.set(cues, pointer + header * 4)
  preparation =
    module._runtime_prepare(kind, mode, pointer, count, payloads) >>> 2
  return preparation
}
function judge<F, M extends Mode, A, K extends Autonymous>(
  data: unknown,
  projection: Projection<M, F, A, K>,
  snapshot: boolean
): boolean {
  incoming.values.length = 0
  incoming.footage = incoming.attachments = undefined
  let preparing = false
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
    const mode = domains[projection.mode],
      scalar = mode >= 3
    const packed = !snapshot && cues[0] === 255 && cues[1] >= 4 && cues[1] <= 9
    const pooled = snapshot || (packed && cues[1] >= 8)
    if ((mode === 2 || mode === 4) && data.length > offset + 2) return false
    if (
      !scalar &&
      (source !== undefined || snapshot) &&
      (mode === 1 ? typeof source !== 'string' : !Array.isArray(source))
    )
      return false
    if (
      mode === 3 &&
      snapshot &&
      (!Array.isArray(source) || !Array.isArray(attachment))
    )
      return false
    if (scalar && packed && source !== undefined && !Array.isArray(source))
      return false
    if (
      mode < 2 &&
      pooled &&
      attachment !== undefined &&
      !Array.isArray(attachment)
    )
      return false
    const extent = scalar
        ? packed
          ? (source?.length ?? 0xffffffff)
          : 1
        : (source?.length ?? 0),
      payloads = mode < 2 && pooled ? (attachment?.length ?? 0) : 0
    preparing = true
    const view = prepare(snapshot ? 3 : 1, mode, cues, extent, payloads)
    preparing = false
    if (!view) return false
    const generation = module.HEAPU32[view],
      pointer = module.HEAPU32[view + 1] >>> 2,
      count = module.HEAPU32[view + 2]
    const validator = projection.isValidFootage
    const keyValidator = projection.isValidAttachment as
      ((value: unknown, owner: unknown) => boolean) | undefined
    if (mode === 3) {
      const keys = snapshot || packed ? attachment : [attachment]
      if (!Array.isArray(keys)) return false
      for (const key of keys) {
        if (
          typeof key !== 'string' &&
          (typeof key !== 'number' || !Number.isFinite(key))
        )
          return false
        if (keyValidator && !keyValidator(key, projection)) return false
        if (module.HEAPU32[view] !== generation) return false
      }
    }
    const bindings = module.HEAPU32[view + 4]
    let positive = 0
    if (mode >= 2) {
      for (let at = pointer, end = at + count * 9; at < end; at += 9) {
        const heap = module.HEAPU32,
          index = heap[at + 2]
        if (
          mode === 3 &&
          (snapshot || packed ? index >= attachment.length : index !== 0)
        )
          return false
        if ((heap[at + 5] | 0) <= 0 || !heap[at + 6]) continue
        const value = scalar
          ? (mode === 3 && snapshot) || packed || (snapshot && bindings > 1)
            ? source?.[positive]
            : source
          : source?.[heap[at + 7]]
        if (mode === 4 && !snapshot && value === undefined) return false
        if (scalar) incoming.values.push(value)
        ++positive
        if (value !== undefined && validator) {
          const valid =
            mode === 4
              ? (validator as (value: unknown, owner: unknown) => boolean)(
                  value,
                  projection
                )
              : (
                  validator as (
                    at: unknown,
                    value: unknown,
                    owner: unknown
                  ) => boolean
                )(
                  mode === 3
                    ? snapshot || packed
                      ? attachment[index]
                      : attachment
                    : index,
                  value,
                  projection
                )
          if (!valid) return false
        }
        if (module.HEAPU32[view] !== generation) return false
      }
      if (mode === 2 && source !== undefined && source.length > positive)
        return false
      if (
        scalar &&
        packed &&
        source !== undefined &&
        source.length !== positive
      )
        return false
      if (mode === 3 && snapshot && source.length !== positive) return false
    } else if (validator && source !== undefined) {
      if (mode === 1) {
        if (
          !(validator as (value: string, owner: unknown) => boolean)(
            source,
            projection
          ) ||
          module.HEAPU32[view] !== generation
        )
          return false
      } else
        for (let at = 0; at < source.length; ++at) {
          const value = source[at]
          if (
            value !== undefined &&
            !(validator as (value: unknown, owner: unknown) => boolean)(
              value,
              projection
            )
          )
            return false
          if (module.HEAPU32[view] !== generation) return false
        }
    }
    if (mode < 2 && keyValidator && attachment !== undefined) {
      if (pooled) {
        for (const value of attachment) {
          if (value !== undefined && !keyValidator(value, projection))
            return false
          if (module.HEAPU32[view] !== generation) return false
        }
      } else if (!keyValidator(attachment, projection)) return false
    }
    if (module.HEAPU32[view] !== generation || preparation !== view)
      return false
    incoming.footage = source
    incoming.attachments = attachment
    incoming.packed = packed
    return true
  } catch (cause) {
    if (preparing) throw cause
    return false
  }
}
