import module from '../wasm/index.js'
import { SequencerError } from '../errors/class.js'

/** Erased predicates retained only by a validated Projection or active editor. */
export type Validators = {
  footage?: (value: unknown, index?: number) => boolean
  attachment?: (value: unknown, index?: number) => boolean
  indexed?: boolean
}

/** Reports which provided value failed; user exceptions propagate to local calls. */
function check(
  validators: Validators,
  values: ReadonlyArray<unknown> | string | undefined,
  start: number,
  end: number,
  index: number,
  attachment: unknown
): number {
  if (validators.footage && values)
    for (let at = start; at < end; ++at) {
      const value = values[at]
      if (
        value !== undefined &&
        !(validators.indexed
          ? validators.footage(value, index + at - start)
          : validators.footage(value))
      )
        return 1
    }
  if (validators.attachment && attachment !== undefined) {
    if (validators.indexed) {
      for (let at = start; at < end; ++at)
        if (!validators.attachment(attachment, index + at - start)) return 2
    } else if (!validators.attachment(attachment)) return 2
  }
  return 0
}

/** Rejects a local edit before it changes replication state. */
export function validateLocal(
  validators: Validators,
  values: ReadonlyArray<unknown> | string,
  index: number,
  attachment: unknown
): void {
  if (!values.length) return
  const failure = check(validators, values, 0, values.length, index, attachment)
  if (failure)
    throw new SequencerError(
      failure === 1
        ? 'FOOTAGE_VALIDATION_FAILED'
        : 'ATTACHMENT_VALIDATION_FAILED',
      failure === 1
        ? 'Footage validation failed.'
        : 'Attachment validation failed.'
    )
}

/** Copies tuple indices before predicates can make other synchronous library calls. */
function indices(
  id: number,
  words: ReadonlyArray<number> | Uint32Array | Uint8Array,
  snapshot: boolean,
  payloads: number
): Uint32Array | undefined {
  const binary = words instanceof Uint8Array
  if (!words.length) return new Uint32Array(0)
  const size = binary ? 1 + Math.ceil(words.length / 4) : words.length
  const pointer = module._runtime_reserve(size)
  if (binary) {
    module.HEAPU32[pointer >>> 2] = words.length
    module.HEAPU8.set(words, pointer + 4)
  } else module.HEAPU32.set(words, pointer >>> 2)
  const result =
    module._runtime_validation(
      id,
      snapshot ? (binary ? 5 : 4) : binary ? 2 : 1,
      pointer,
      size,
      payloads
    ) >>> 2
  if (!result) return undefined
  const heap = module.HEAPU32,
    begin = heap[result] >>> 2
  return heap.slice(begin, begin + heap[result + 1] * 3)
}

/** Checks application values only; malformed metadata remains the native parser's concern. */
function accepts(
  id: number,
  validators: Validators,
  entry: unknown,
  snapshot: boolean
): boolean {
  if (!Array.isArray(entry)) return true
  const words = entry[0]
  if (
    !Array.isArray(words) &&
    !(words instanceof Uint32Array) &&
    !(words instanceof Uint8Array)
  )
    return true
  const source = entry[1]
  if (
    source !== undefined &&
    source !== null &&
    !Array.isArray(source) &&
    typeof source !== 'string'
  )
    return true
  const values = source ?? undefined
  const packed =
    words instanceof Uint8Array &&
    words[0] === 255 &&
    words[1] >= 4 &&
    words[1] <= 9
  const pooled = snapshot || (packed && words[1] >= 8)
  const payloads = pooled && Array.isArray(entry[2]) ? entry[2] : undefined
  if (!validators.indexed) {
    if (
      !snapshot &&
      !packed &&
      (words instanceof Uint8Array
        ? words[0] & 128
        : words.length !== 6 || words[5] <= 0 || words[5] >= 0x80000000)
    )
      return true
    if (
      check(
        validators,
        values,
        0,
        values?.length ?? 0,
        0,
        pooled ? undefined : entry[2]
      )
    )
      return false
    if (payloads)
      for (const value of payloads)
        if (check(validators, undefined, 0, 0, 0, value)) return false
    return true
  }
  const rows = indices(id, words, snapshot, payloads?.length ?? 0)
  if (!rows) return false
  for (let at = 0; at < rows.length; at += 3) {
    const start = rows[at + 1],
      reference = rows[at + 2],
      attachment = pooled
        ? reference
          ? payloads?.[reference - 1]
          : undefined
        : entry[2]
    if (check(validators, values, start, start + 1, rows[at], attachment))
      return false
  }
  return true
}

/** Ignores complete rejected packets while preserving the order of the others. */
export function validateGossip(
  id: number,
  validators: Validators,
  value: unknown
): unknown {
  if (!Array.isArray(value)) return value
  let accepted: unknown[] | undefined
  for (let at = 0; at < value.length; ++at) {
    let valid = false
    try {
      valid = accepts(id, validators, value[at], false)
    } catch {}
    if (valid) accepted?.push(value[at])
    else accepted ??= value.slice(0, at)
  }
  return accepted ?? value
}

/** Rejects an external snapshot without applying any of its state. */
export function validateSequence(
  id: number,
  validators: Validators,
  value: unknown
): boolean {
  try {
    return accepts(id, validators, value, true)
  } catch {
    return false
  }
}

/** Queries mode once when a constructor installs predicates. */
export function configureValidation(
  id: number,
  validators: Validators
): Validators {
  return {
    footage: validators.footage,
    attachment: validators.attachment,
    indexed: !!module._runtime_validation(id, 0, 0, 0, 0),
  }
}
