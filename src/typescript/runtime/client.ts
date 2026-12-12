import module from '../wasm/index.js'
import { SequencerError } from '../errors/class.js'
import {
  validateLocal,
  validateGossip,
  validateSequence,
  type Validators,
} from './validation.js'
import { Operation, type Opcode } from './protocol.js'
import type {
  AttachmentOptions,
  Batch,
  Gossip,
  TupleParams,
} from '../types/type.js'

/** Footage bindings: undefined is released; null retains missing application content. */
type AttachmentState = {
  values: unknown[] | undefined
  inherited: boolean
  last: number
  input: readonly unknown[] | undefined
}
type Bindings = Array<ReadonlyArray<unknown> | string | null | undefined> & {
  attachments?: WeakRef<AttachmentState>
}
let attachmentOwners: WeakMap<object, AttachmentState> | undefined
// Attachment lookup is activated once, when the first enabled Projection is created.
let attachmentState: (content: Bindings) => AttachmentState | undefined = () =>
  undefined
function bindAttachment(
  s: AttachmentState,
  token: number,
  value: unknown
): void {
  if (value !== undefined) (s.values ??= [undefined])[token] = value
  else if (s.values) s.values[token] = undefined
}
/** Interns opaque payloads for one outgoing packet without changing numeric values. */
function indexPayload(
  values: unknown[],
  indices: Map<unknown, number>,
  value: unknown
): number {
  const key = Object.is(value, -0) ? indices : value
  let index = indices.get(key)
  if (index === undefined) {
    index = values.push(value)
    indices.set(key, index)
  }
  return index
}
function attachmentSnapshot(value: unknown): boolean {
  if (!Array.isArray(value)) return false
  const w = value[0]
  return w instanceof Uint8Array
    ? w[0] === 255 && w[1] === 3
    : (Array.isArray(w) || w instanceof Uint32Array) && w[0] === 0 && w[1] === 0
}
/** Opaque values follow the same native binding positions as their Footage. */
function selectAttachment(
  s: AttachmentState,
  id: number,
  at: number,
  value: unknown
): unknown {
  if (value !== undefined || !s.inherited || !s.values) return value
  const pointer = module._runtime_value(id, at ? at - 1 : 0) >>> 2
  return pointer ? s.values?.[module.HEAPU32[pointer]] : undefined
}

/** Groups short strings while retaining long string values. */
function readArrayText(
  source: ReadonlyArray<unknown>,
  start: number,
  length: number
): string {
  const parts: string[] = []
  let text = '',
    used = 0
  for (let at = start, end = start + length; at < end; ++at) {
    const value = source[at]
    const part = value === undefined ? '\0' : '' + (value as string)
    if (part.length <= 8) {
      parts[used++] = part
      if (used < 4096) continue
    }
    if (used) {
      parts.length = used
      text += parts.join('')
      used = 0
    }
    if (part.length > 8) text += part
  }
  if (used) {
    parts.length = used
    text += parts.join('')
  }
  return text
}
/** Concatenates native spans while bounding temporary character storage. */
function readText(
  content: Bindings,
  pointer: number,
  count: number,
  description = 'Sequence'
): string {
  const heap = module.HEAPU32
  let text = ''
  let backingLength = 0
  try {
    if (count === 1) {
      const at = pointer >>> 2,
        source = content[heap[at]]
      if (
        typeof source === 'string' &&
        heap[at + 1] + heap[at + 2] <= source.length
      ) {
        if (heap[at + 1] === 0 && heap[at + 2] === source.length) return source
        const part = source.slice(heap[at + 1], heap[at + 1] + heap[at + 2])
        // Detach a short checkpoint from a much larger string backing.
        return description === 'Sequence' && source.length > part.length * 2
          ? (' ' + part).slice(1)
          : part
      }
    }
    for (let at = pointer >>> 2, end = at + count * 3; at < end; at += 3) {
      const source = content[heap[at]],
        start = heap[at + 1],
        length = heap[at + 2]
      if (typeof source === 'string') {
        if (description === 'Sequence')
          backingLength = Math.max(backingLength, source.length)
        const part = source.slice(start, start + length)
        text += part
        if (part.length < length) text += '\0'.repeat(length - part.length)
      } else if (!source) text += '\0'.repeat(length)
      else if (length > 786432) text += readArrayText(source, start, length)
      else
        for (let i = 0; i < length; ++i) {
          const value = source[start + i]
          text += value === undefined ? '\0' : (value as string)
        }
    }
    return backingLength > text.length * 2 ? (' ' + text).slice(1) : text
  } catch (cause) {
    throw new SequencerError(
      'STRING_ENCODING_FAILED',
      `${description} Footage could not be encoded as a string.`,
      { cause }
    )
  }
}

/** Materializes ordered Footage spans, including undefined slots for omitted content. */
function readValues(
  content: Bindings,
  pointer: number,
  count: number,
  sequence?: boolean
): unknown[] {
  if (count === 1) {
    const heap = module.HEAPU32,
      begin = pointer >>> 2,
      source = content[heap[begin]],
      start = heap[begin + 1],
      size = heap[begin + 2]
    if (source && start + size <= source.length)
      return typeof source === 'string'
        ? source.slice(start, start + size).split('')
        : source.slice(start, start + size)
  }
  const heap = module.HEAPU32
  const begin = pointer >>> 2,
    end = begin + count * 3
  if (sequence && count > 1) {
    // Adjacent native spans sharing a source can be copied together, regardless
    // of which runtime fragments produced them. Snapshot order stays unchanged.
    const parts: unknown[][] = []
    for (let at = begin; at < end;) {
      const source = content[heap[at]],
        start = heap[at + 1]
      let size = heap[at + 2]
      at += 3
      while (
        at < end &&
        content[heap[at]] === source &&
        heap[at + 1] === start + size
      ) {
        size += heap[at + 2]
        at += 3
      }
      if (typeof source === 'string' && start + size <= source.length)
        parts.push(source.slice(start, start + size).split(''))
      else if (
        source &&
        typeof source !== 'string' &&
        start + size <= source.length
      )
        parts.push(
          start === 0 && size === source.length
            ? (source as unknown[])
            : source.slice(start, start + size)
        )
      else {
        const items: unknown[] = []
        for (let i = 0; i < size; ++i) items.push(source?.[start + i])
        parts.push(items)
      }
    }
    let result: unknown[] = []
    // Bound argument count when concatenating many fragmented source arrays.
    for (let at = 0; at < parts.length; at += 16384)
      result = result.concat.apply(result, parts.slice(at, at + 16384))
    return result
  }
  let size = 0
  for (let at = begin; at < end; at += 3) size += heap[at + 2]
  const result = new Array<unknown>(size)
  // Every returned span is positive, so equal total size means one Frame per span.
  if (size === count) {
    for (let at = begin, target = 0; at < end; at += 3)
      result[target++] = content[heap[at]]?.[heap[at + 1]]
    return result
  }
  let target = 0
  for (let at = begin; at < end; at += 3) {
    const source = content[heap[at]],
      start = heap[at + 1],
      length = heap[at + 2]
    if (source)
      for (let at = start, end = start + length; at < end; ++at)
        result[target++] = source[at]
    else {
      result.fill(undefined, target, target + length)
      target += length
    }
  }
  return result
}
/** Copies borrowed WASM words into metadata that survives subsequent native calls. */
function readWords(pointer: number, count: number): number[] {
  const heap = module.HEAPU32
  const result = new Array<number>(count)
  for (let i = 0, at = pointer >>> 2; i < count; ++i) result[i] = heap[at + i]
  return result
}
/** Copies encoded bytes before the shared native output can be reused. */
function readBytes(pointer: number, count: number): Uint8Array {
  return module.HEAPU8.slice(pointer, pointer + count)
}
/** Reads borrowed numeric Entries without constructing native descriptors. */
function readNumericGossip(
  content: Bindings,
  pointer: number,
  count: number,
  state?: AttachmentState
): unknown[] {
  const heap = module.HEAPU32
  const entries: unknown[] = []
  const tuple = !!(pointer & 2)
  for (let at = pointer >>> 2, end = at + count * 10; at < end; at += 10) {
    const acknowledgement = heap[at + 9]
    const coordinates = readWords(at * 4, acknowledgement || 6)
    if (acknowledgement) entries.push(coordinates)
    else {
      const token = heap[at + 6],
        source = content[token] ?? undefined
      const footage =
        tuple && source && source.length !== 1
          ? source.slice(heap[at + 7], heap[at + 7] + 1)
          : source
      const attachment = state?.values?.[token]
      entries.push(
        attachment === undefined
          ? footage === undefined
            ? [coordinates]
            : [coordinates, footage]
          : [coordinates, footage, attachment]
      )
    }
  }
  return entries
}

/** Joins numeric output descriptors with retained JavaScript Footage references. */
function readGossip(
  content: Bindings,
  pointer: number,
  count: number,
  state?: AttachmentState
): unknown[] {
  if (pointer & 1) return readNumericGossip(content, pointer, count, state)
  const heap = module.HEAPU32
  const entries: unknown[] = []
  for (let at = pointer >>> 2, end = at + count * 4; at < end; at += 4) {
    const tag = heap[at],
      tuple = tag === 5
    const coordinates = readBytes(heap[at + 1], heap[at + 2])
    if (tag === 4) entries.push(coordinates)
    else {
      const source = content[heap[at + 3]] ?? undefined
      const offset = tuple ? heap[(heap[at + 1] - 4) >>> 2] : 0
      const footage =
        tuple && source && source.length !== 1
          ? source.slice(offset, offset + 1)
          : source
      const attachment = state?.values?.[heap[at + 3]]
      entries.push(
        attachment === undefined
          ? footage === undefined
            ? [coordinates]
            : [coordinates, footage]
          : [coordinates, footage, attachment]
      )
    }
  }
  return entries
}

/** High-water handle; released handles are reused before allocating another. */
let nextProjection = 0
/** Per-Projection binding tables; token zero is reserved for absent content. */
const bindings: Array<Bindings | undefined> = []
/** Released handles available after native history and JavaScript bindings are cleared. */
const free: number[] = []
/** Best-effort collection fallback; explicit destroy supplies deterministic release. */
const finalizer = new FinalizationRegistry<number>(release)

/** Estimates retained slots at eight bytes and string code units at two bytes each. */
function memory(): {
  bytes: number
  wasmBytes: number
  javascriptBytes: number
} {
  const arrays = new Set<ReadonlyArray<unknown>>([bindings, free])
  const strings = new Set<string>()
  for (let id = 0; id < bindings.length; ++id) {
    const content = bindings[id]
    if (!content) continue
    arrays.add(content)
    // Multiple hydrated roots can retain the same flat Footage array.
    for (const footage of content)
      if (typeof footage === 'string') strings.add(footage)
      else if (footage) arrays.add(footage)
  }
  let javascriptBytes = 0
  for (const content of bindings) {
    const s = content && attachmentState(content)
    if (s?.values) arrays.add(s.values)
  }
  for (const array of arrays) javascriptBytes += array.length * 8
  for (const text of strings) javascriptBytes += text.length * 2
  const wasmBytes = module.HEAPU32.buffer.byteLength
  return { bytes: wasmBytes + javascriptBytes, wasmBytes, javascriptBytes }
}

/**
 * Allocates matching native history and JavaScript bindings.
 * @param owner Projection whose collection may release the handle.
 * @param actorID Actor used for Acknowledgements.
 * @param sequence Optional trusted retained state.
 * @returns Native handle, registered only after successful hydration.
 */
export function create(
  owner: object,
  actorID: number,
  sequence?: unknown,
  tupleParams?: TupleParams,
  stringFootage?: boolean,
  attachmentOptions?: AttachmentOptions
): number {
  // Seed once per runtime; individual Projections receive fresh native Session clocks.
  if (nextProjection === 0)
    module._runtime_seed(crypto.getRandomValues(new Uint32Array(1))[0])
  const id = free.pop() ?? nextProjection++
  bindings[id] = [null]
  try {
    const encoded = attachmentSnapshot(sequence)
    if (encoded && attachmentOptions && !attachmentOptions.enabled)
      throw new SequencerError(
        'INVALID_ATTACHMENTS',
        'Snapshot attachments require attachment mode.'
      )
    if (attachmentOptions?.enabled || encoded) {
      const state: AttachmentState = {
        values: undefined,
        inherited: !!attachmentOptions?.inherited,
        last: 0,
        input: undefined,
      }
      if (attachmentOwners === undefined) {
        attachmentOwners = new WeakMap()
        attachmentState = (content) => content.attachments?.deref()
      }
      attachmentOwners.set(owner, state)
      bindings[id]!.attachments = new WeakRef(state)
    }
    if (sequence === undefined)
      module._runtime_create(
        id,
        actorID,
        tupleParams?.enabled ? 1 : 0,
        tupleParams?.maxLength ?? 0xffffffff
      )
    else
      call(
        Operation.Create,
        id,
        actorID,
        sequence,
        tupleParams,
        stringFootage,
        undefined,
        attachmentOptions
      )
  } catch (error) {
    // Failed hydration must release both sides before this handle can be reused.
    release(id)
    throw error
  }
  finalizer.register(owner, id, owner)
  return id
}
/** Releases a live handle and cancels its owner's collection callback. */
export function destroy(owner: object, id: number): void {
  finalizer.unregister(owner)
  if (attachmentOwners !== undefined) {
    const state = attachmentOwners.get(owner)
    if (state !== undefined) {
      if (state.values !== undefined) state.values = undefined
      if (state.input !== undefined) state.input = undefined
      attachmentOwners.delete(owner)
    }
  }
  release(id)
}
/** Returns a fully cleared handle to the free list exactly once. */
function release(id: number): void {
  if (!bindings[id]) return
  module._runtime_dispatch(Operation.Destroy, id, 0, 0, 0, 0, 0)
  bindings[id] = undefined
  free.push(id)
}
/** Reads the maintained Frame count through the dedicated scalar export. */
export function length(id: number): number {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  return module._runtime_length(id) >>> 0
}
/** Resolves one visible Frame natively, then reads its JavaScript binding slot. */
export function value<T>(
  id: number,
  at: number,
  withAttachments = false
): T | undefined | [T | undefined, unknown?] {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const pointer = module._runtime_value(id, at) >>> 2
  if (!pointer) return withAttachments ? [undefined] : undefined
  // Native allocation may grow memory; acquire the current view after the call.
  const heap = module.HEAPU32
  const content = bindings[id]!,
    token = heap[pointer]
  const value = content[token]?.[heap[pointer + 1]] as T | undefined
  if (!withAttachments) return value
  const attachment = attachmentState(content)?.values?.[token]
  return attachment === undefined ? [value] : [value, attachment]
}

/** Groups values by attachment in one pass over native spans and Frame values. */
function readAttachedValues(
  content: Bindings,
  pointer: number,
  count: number,
  stringEncode: boolean | undefined
): [unknown[] | string, unknown?][] {
  const attachments = attachmentState(content)?.values
  if (!attachments)
    return [
      [
        stringEncode
          ? readText(content, pointer, count, 'Projection.values()')
          : readValues(content, pointer, count),
      ],
    ]
  const heap = module.HEAPU32,
    result: [unknown[] | string, unknown?][] = []
  let segment: [unknown[] | string, unknown?] | undefined,
    backing = 0
  try {
    for (let at = pointer >>> 2, end = at + count * 3; at < end; at += 3) {
      const source = content[heap[at]],
        start = heap[at + 1],
        size = heap[at + 2],
        attachment = attachments[heap[at]]
      if (!segment || !Object.is(segment[1], attachment)) {
        if (
          segment &&
          stringEncode &&
          backing > (segment[0] as string).length * 2
        )
          segment[0] = (' ' + segment[0]).slice(1)
        segment =
          attachment === undefined
            ? [stringEncode ? '' : []]
            : [stringEncode ? '' : [], attachment]
        result.push(segment)
        backing = 0
      }
      if (stringEncode && typeof source === 'string') {
        backing = Math.max(backing, source.length)
        const part = source.slice(start, start + size)
        segment[0] += part
        if (part.length < size) segment[0] += '\0'.repeat(size - part.length)
      } else if (
        typeof source === 'string' &&
        !segment[0].length &&
        start + size <= source.length
      ) {
        segment[0] = source.slice(start, start + size).split('')
      } else
        for (let i = 0; i < size; ++i) {
          const value = source?.[start + i]
          if (stringEncode)
            segment[0] += value === undefined ? '\0' : (value as string)
          else (segment[0] as unknown[]).push(value)
        }
    }
  } catch (cause) {
    if (!stringEncode) throw cause
    throw new SequencerError(
      'STRING_ENCODING_FAILED',
      'Projection.values() Footage could not be encoded as a string.',
      { cause }
    )
  }
  if (segment && stringEncode && backing > (segment[0] as string).length * 2)
    segment[0] = (' ' + segment[0]).slice(1)
  return result
}
/** Reads an inclusive visible range without mutation descriptors or input storage. */
export function values<T>(
  id: number,
  start?: number,
  end?: number,
  stringEncode?: boolean,
  withAttachments = false
): T[] | string | [unknown[] | string, unknown?][] {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const pointer =
    module._runtime_values(id, start ?? 0, end ?? 0xffffffff) >>> 2
  if (!pointer)
    throw new SequencerError(
      'NATIVE_OPERATION_FAILED',
      'Projection.values() failed in the native runtime.'
    )
  const heap = module.HEAPU32
  const spans = heap[pointer],
    count = heap[pointer + 1]
  if (!count) return withAttachments ? [] : stringEncode ? '' : []
  const content = bindings[id]!
  if (withAttachments)
    return readAttachedValues(content, spans, count, stringEncode)
  if (stringEncode)
    return readText(content, spans, count, 'Projection.values()')
  if (count === 1) {
    const begin = spans >>> 2,
      source = content[heap[begin]],
      start = heap[begin + 1],
      end = start + heap[begin + 2]
    if (source && end <= source.length)
      return (
        typeof source === 'string'
          ? source.slice(start, end).split('')
          : source.slice(start, end)
      ) as T[]
  }
  return readValues(content, spans, count) as T[]
}
/** Exports native spans directly, with optional string Footage assembled in JavaScript. */
export function sequence<T>(
  id: number,
  stringEncode?: boolean,
  binaryEncode?: boolean
): T {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  return readResult(
    Operation.Sequence,
    id,
    module._runtime_dispatch(
      Operation.Sequence |
        (binaryEncode ? 128 : 0) |
        (attachmentState(bindings[id]!)?.values ? 64 : 0),
      id,
      0,
      0,
      0,
      0,
      0
    ),
    stringEncode,
    binaryEncode
  ) as T
}
/** Authors trusted local Frames through the dedicated six-word result path. */
export function insert<T>(
  id: number,
  values: T[] | string,
  at: number,
  binaryEncode?: boolean,
  attachment?: unknown,
  resolved = false,
  validation?: Validators
): unknown {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const content = bindings[id]!
  const state = attachmentState(content)
  let options = 0
  if (state) {
    attachment = resolved
      ? attachment
      : selectAttachment(state, id, at, attachment)
    options = 64 | (Object.is(state.values?.[state.last], attachment) ? 0 : 32)
  }
  if (validation && !resolved) {
    validateLocal(validation, values, at, attachment)
    if (bindings[id] !== content)
      throw new SequencerError(
        'PROJECTION_DESTROYED',
        'Projection has been destroyed.'
      )
  }
  const count = values.length + (typeof values === 'string' ? 0x80000000 : 0)
  const incoming = content.length
  if (state) bindAttachment(state, incoming, attachment)
  const pointer =
    (binaryEncode
      ? module._runtime_insert_binary(id, count, incoming, at, options)
      : module._runtime_insert(id, count, incoming, at, options)) >>> 2
  const heap = module.HEAPU32
  const token = heap[pointer + 6]
  // An extension reads its suffix directly; only retained or general results need a binding.
  if (!token || token === 0xffffffff) content.push(values)
  // Tuple batches contain one canonical Insertion per stable index.
  if (token === 0xffffffff)
    return readResult(
      Operation.Insert,
      id,
      heap[pointer + 7],
      undefined,
      binaryEncode
    )
  const coordinates = binaryEncode
    ? readBytes(heap[pointer], heap[pointer + 1])
    : [
        heap[pointer],
        heap[pointer + 1],
        heap[pointer + 2],
        heap[pointer + 3],
        heap[pointer + 4],
        heap[pointer + 5],
      ]
  // A nonzero target means the suffix extends an existing canonical Insertion.
  // Gossip retains the caller's suffix; only the internal binding is concatenated.
  if (token) {
    let footage = content[token] as unknown[] | string
    const extent = heap[pointer + 7]
    if (extent & 0x80000000) {
      // Preserve caller arrays and retained snapshots before extending private Footage.
      const base = heap[pointer + 8]
      footage = footage.slice(base, base + (extent & 0x7fffffff))
      content[token] = footage
    }
    if (typeof footage === 'string' && typeof values === 'string')
      content[token] = footage + values
    else {
      if (typeof footage === 'string')
        content[token] = footage = footage.split('')
      const end = footage.length
      for (let i = 0; i < values.length; ++i) footage[end + i] = values[i]
    }
  }
  if (state) {
    state.last = token && token !== 0xffffffff ? token : incoming
    if (state.values) state.values.length = content.length
  }
  return [
    attachment === undefined || !state
      ? [coordinates, values]
      : [coordinates, values, attachment],
  ]
}

/** Collects native coordinates while retaining application Footage in JavaScript. */
export function batch<T>(
  getId: () => number,
  edit: (batch: Batch<T, unknown>) => void,
  validation?: Validators
): Gossip<T, boolean, true> {
  const id = getId()
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  let state = attachmentState(bindings[id]!)
  let outgoing: unknown[] | undefined
  let outgoingIndices: Map<unknown, number> | undefined
  let firstAttachment = 0
  let handle = 0
  let firstGossip: Gossip<T, boolean, true> | undefined
  let active = true,
    owner: (() => number) | undefined = getId,
    text = '',
    parts: Array<Array<T> | string> | undefined,
    size = 0
  const mutate = (
    operation: Opcode,
    values?: Array<T> | string,
    start?: number,
    end?: number,
    attachment?: unknown
  ) => {
    if (!active) throw new SequencerError('BATCH_CLOSED', 'Batch has finished.')
    const id = owner!()
    if (id < 0)
      throw new SequencerError(
        'PROJECTION_DESTROYED',
        'Projection has been destroyed.'
      )
    const contentBefore = bindings[id]
    if (values !== undefined && values.length) {
      if (state)
        attachment = selectAttachment(state, id, start ?? 0, attachment)
      if (validation) {
        validateLocal(validation, values, start ?? 0, attachment)
        if (bindings[id] !== contentBefore)
          throw new SequencerError(
            'PROJECTION_DESTROYED',
            'Projection has been destroyed.'
          )
      }
    }
    let flags = 0,
      annotation = 0
    if (state) {
      flags = 64
      if (values !== undefined && values.length) {
        if (!Object.is(state.values?.[state.last], attachment)) flags |= 32
        if (attachment !== undefined) {
          outgoing ??= []
          outgoingIndices ??= new Map()
          annotation = indexPayload(outgoing, outgoingIndices, attachment)
        }
      }
    }
    if (!handle) {
      if (firstGossip === undefined && operation === Operation.Insert) {
        if (values!.length > 1)
          handle = module._runtime_batch_begin(id, 1) >>> 0
        if (!handle) {
          firstGossip = insert(
            id,
            values!,
            start!,
            true,
            attachment,
            true
          ) as Gossip<T, boolean, true>
          firstAttachment = annotation
          size = values!.length
          if (typeof values === 'string') text = values
          else parts = [values!]
          return
        }
      }
      if (!handle) handle = module._runtime_batch_begin(id, 0) >>> 0
      if (handle === 0xffffffff) {
        handle = 0
        throw new SequencerError(
          'NATIVE_OPERATION_FAILED',
          'Projection.batch() could not start.'
        )
      }
      if (firstGossip) {
        const words = firstGossip[0][0] as Uint8Array
        const pointer = module._runtime_reserve(Math.ceil(words.length / 4))
        module.HEAPU8.set(words, pointer)
        module._runtime_batch_append(
          handle,
          pointer,
          words.length,
          firstAttachment
        )
        firstGossip = undefined
      }
    }
    if (values !== undefined) {
      if (values.length) {
        size += values.length
        if (typeof values === 'string' && parts === undefined) text += values
        else {
          parts ??= text.length ? [text] : []
          parts.push(values)
        }
      }
    }
    let content = 0,
      count = 0
    if (values !== undefined) {
      content = bindings[id]!.push(values) - 1
      if (state) {
        bindAttachment(state, content, attachment)
        state.last = content
      }
      count = values.length + (typeof values === 'string' ? 0x80000000 : 0)
    }
    const pointer = module._runtime_batch_edit(
      handle,
      operation | flags,
      count,
      content,
      start ?? 0xffffffff,
      end ?? 0xffffffff,
      bindings[id]!.length,
      annotation
    )
    if (!pointer)
      throw new SequencerError(
        'NATIVE_OPERATION_FAILED',
        'Projection.batch() failed in the native runtime.'
      )
    if (pointer !== 1) {
      const heap = module.HEAPU32,
        header = pointer >>> 2
      if (
        !state &&
        operation === Operation.Insert &&
        typeof values === 'string'
      ) {
        const at = heap[header + 7] >>> 2,
          content = bindings[id]!,
          token = heap[at],
          footage = content[token]
        // A complete private text root needs only concatenation and the suffix release.
        if (typeof footage === 'string' && footage.length === heap[at + 4]) {
          content[token] = footage + values
          content.pop()
          return
        }
      }
      readResult(operation, id, pointer)
    }
  }
  try {
    edit({
      insert: (values, at, attachment) =>
        mutate(Operation.Insert, values, at, undefined, attachment),
      remove: (start, end) => mutate(Operation.Remove, undefined, start, end),
      replace: (values, start, end, attachment) =>
        mutate(Operation.Replace, values, start, end, attachment),
    })
    active = false
    if (!handle) return firstGossip ?? []
    const pointer = module._runtime_batch_end(handle, 1) >>> 2
    handle = 0
    if (!pointer)
      throw new SequencerError(
        'NATIVE_OPERATION_FAILED',
        'Projection.batch() could not finish.'
      )
    const heap = module.HEAPU32,
      first = heap[pointer],
      firstSize = heap[pointer + 1],
      second = heap[pointer + 2],
      secondSize = heap[pointer + 3]
    const words = new Uint8Array(firstSize + secondSize)
    words.set(module.HEAPU8.subarray(first, first + firstSize))
    words.set(module.HEAPU8.subarray(second, second + secondSize), firstSize)
    if (!size) return [[words]]
    let footage: Array<T | undefined> | string = text
    if (parts !== undefined) {
      if (parts.length === 1) footage = parts[0]
      else {
        const joined: Array<T | string | undefined> = []
        for (const part of parts)
          for (let i = 0; i < part.length; ++i) joined.push(part[i])
        footage = joined as Array<T | undefined>
      }
    }
    return [
      [words, footage, ...(outgoing?.length ? [outgoing] : [])],
    ] as unknown as Gossip<T, boolean, true>
  } finally {
    active = false
    owner = undefined
    validation = undefined
    text = ''
    parts = undefined
    firstGossip = undefined
    outgoing = undefined
    outgoingIndices = undefined
    state = undefined
    if (handle) module._runtime_batch_end(handle, 0)
  }
}

/** Reads only the binding count; native parsing validates the complete packet. */
function batchBindings(words: Uint8Array): number {
  let count = 0
  for (
    let at = 2, shift = 0;
    at < words.length && shift <= 28;
    ++at, shift += 7
  ) {
    const part = words[at]
    if (shift === 28 && part > 15) return 0
    count |= (part & 127) << shift
    if (!(part & 128)) return count >>> 2
  }
  return 0
}
/** Validates remote tuple lanes and supplies a descriptor batch to native application. */
export function apply<T>(
  id: number,
  value: unknown,
  stringEncode?: boolean,
  binaryEncode?: boolean,
  validation?: Validators
): T {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  if (validation) {
    const contents = bindings[id]
    value = validateGossip(id, validation, value)
    if (bindings[id] !== contents)
      throw new SequencerError(
        'PROJECTION_DESTROYED',
        'Projection has been destroyed.'
      )
  }
  // An invalid outer shape becomes a rejected descriptor; native prefix handling stays uniform.
  const entries: unknown[] = Array.isArray(value) ? value : [null]
  let words = 1 + entries.length * 3
  for (const entry of entries) {
    const data =
      Array.isArray(entry) && typeof entry[0] !== 'number' ? entry[0] : entry
    if (data instanceof Uint8Array) {
      words += Math.ceil(data.length / 4)
      if (
        Array.isArray(entry) &&
        data[0] === 255 &&
        data[1] >= 4 &&
        data[1] <= 9
      )
        words += data[1] >= 8 ? 3 : 1
    } else if (Array.isArray(data) || data instanceof Uint32Array)
      words += data.length
  }

  // Each input record stores its tag, word count and content token before its payload.
  const pointer = module._runtime_reserve(words)
  const heap = module.HEAPU32,
    base = pointer >>> 2
  const bytes = module.HEAPU8
  const contents = bindings[id]!
  const firstBinding = contents.length
  const state = attachmentState(contents)
  let attachmentInput: unknown[] | undefined
  const absent = 0xffffffff

  let data = base + 1,
    singleBatch = false
  heap[base] = entries.length
  for (const entry of entries) {
    const insertion = Array.isArray(entry) && typeof entry[0] !== 'number'
    const numbers = insertion ? entry[0] : entry
    const binary = numbers instanceof Uint8Array
    const packed =
      binary &&
      insertion &&
      numbers[0] === 255 &&
      numbers[1] >= 4 &&
      numbers[1] <= 9
    let numeric = binary || numbers instanceof Uint32Array
    if (Array.isArray(numbers)) {
      numeric = true
      for (let i = 0; i < numbers.length; ++i) {
        const word = numbers[i]
        if (
          (typeof word !== 'number' || word !== word >>> 0) &&
          // Sparse JSON-style arrays retain the same present-element validation semantics.
          i in numbers
        ) {
          numeric = false
          break
        }
      }
    }
    const footage = insertion ? entry[1] : undefined
    let text = false
    const annotated = packed && (numbers as Uint8Array)[1] >= 8
    const shape = insertion
      ? entry.length <= (state ? 3 : 2) &&
        (!annotated || (state && Array.isArray(entry[2]))) &&
        entry.length > 0 &&
        (footage === undefined ||
          (state && entry.length === 3 && footage === null) ||
          Array.isArray(footage) ||
          (text = typeof footage === 'string'))
      : true
    const tag =
      numeric && shape
        ? binary
          ? insertion
            ? packed
              ? text
                ? annotated
                  ? 12
                  : 8
                : annotated
                  ? 11
                  : 7
              : text
                ? 5
                : 4
            : 6
          : insertion
            ? text
              ? 3
              : 0
            : 1
        : 2
    const count =
      binary || Array.isArray(numbers) || numbers instanceof Uint32Array
        ? numbers.length
        : 0
    heap[data] = tag
    heap[data + 1] = count
    // Masks never own content. Rejected coordinates need no JS binding.
    heap[data + 2] =
      insertion &&
      tag !== 2 &&
      (binary
        ? count > 0 && !(numbers[0] & 128)
        : count === 6 && numbers[5] > 0 && numbers[5] < 0x80000000)
        ? contents.push(footage ?? null) - 1
        : 0
    if (state && insertion && heap[data + 2])
      bindAttachment(state, heap[data + 2], entry[2])
    data += 3
    if (tag === 7 || tag === 8 || tag === 11 || tag === 12) {
      singleBatch = entries.length === 1
      const extent =
        (footage as Array<unknown> | string | undefined)?.length ?? 0
      const count = Math.min(
        batchBindings(numbers as Uint8Array),
        annotated ? (numbers as Uint8Array).length : extent
      )
      if (count) {
        heap[data - 1] = contents.length
        for (let at = 0; at < count; ++at)
          contents.push(
            (tag === 8 || tag === 12) && (numbers as Uint8Array)[1] & 1
              ? (footage as string)[at]
              : ((footage as Array<unknown> | string | undefined) ?? null)
          )
      }
      heap[data++] = extent
      if (annotated) {
        heap[data++] = attachmentInput?.length ?? 0
        heap[data++] = entry[2].length
        attachmentInput ??= []
        for (const value of entry[2]) attachmentInput.push(value)
      }
    }
    if (binary) {
      bytes.set(numbers, data * 4)
    } else if (numeric) {
      if (insertion && count === 6) {
        heap[data] = numbers[0]
        heap[data + 1] = numbers[1]
        heap[data + 2] = numbers[2]
        heap[data + 3] = numbers[3]
        heap[data + 4] = numbers[4]
        heap[data + 5] = numbers[5]
      } else heap.set(numbers as ArrayLike<number>, data)
    }
    data += binary ? Math.ceil(count / 4) : count
  }
  if (state) state.input = attachmentInput
  const resultPointer = singleBatch
    ? module._runtime_apply_batch(
        id,
        pointer,
        words,
        (binaryEncode ? 1 : 0) | (state ? 64 : 0),
        contents.length
      )
    : module._runtime_dispatch(
        Operation.Apply | (binaryEncode ? 128 : 0) | (state ? 64 : 0),
        id,
        contents.length,
        0,
        0,
        pointer,
        words
      )
  if (module.HEAPU32[resultPointer >>> 2] === 0) {
    // Entries after a rejected input were never consumed by WASM.
    const consumed = module.HEAPU32[(resultPointer >>> 2) + 11]
    contents.length = Math.max(firstBinding, consumed + 1)
  }
  return readResult(
    Operation.Apply,
    id,
    resultPointer,
    stringEncode,
    binaryEncode
  ) as T
}
/** Sizes general-dispatch numeric storage; local scalar operations need no tuple validation. */
function inputSize(operation: Opcode, value: unknown, other: unknown): number {
  if (operation === Operation.Create || operation === Operation.Merge) {
    const sequence = operation === Operation.Create ? other : value
    return Array.isArray(sequence) &&
      (Array.isArray(sequence[0]) || sequence[0] instanceof Uint32Array)
      ? sequence[0].length
      : Array.isArray(sequence) && sequence[0] instanceof Uint8Array
        ? 1 + Math.ceil(sequence[0].length / 4)
        : 0
  }
  return 0
}

/** Executes general ABI operations while leaving all Frame resolution to WASM. */
export function call<T>(
  operation: Exclude<
    Opcode,
    | typeof Operation.Apply
    | typeof Operation.Insert
    | typeof Operation.Sequence
    | typeof Operation.Destroy
  >,
  id: number,
  value?: unknown,
  at?: unknown,
  end?: unknown,
  stringEncode?: boolean,
  binaryEncode?: boolean,
  attachment?: unknown,
  validation?: Validators
): T {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const contents = bindings[id]!
  const state = attachmentState(contents)
  if (validation) {
    const accepted =
      operation !== Operation.Merge || validateSequence(id, validation, value)
    if (operation === Operation.Replace) {
      if (state)
        attachment = selectAttachment(
          state,
          id,
          (at as number | undefined) ?? 0,
          attachment
        )
      validateLocal(
        validation,
        value as unknown[] | string,
        (at as number | undefined) ?? 0,
        attachment
      )
    }
    if (bindings[id] !== contents)
      throw new SequencerError(
        'PROJECTION_DESTROYED',
        'Projection has been destroyed.'
      )
    if (!accepted) return [[]] as T
  }
  const snapshot = operation === Operation.Create ? at : value
  const payloads =
    Array.isArray(snapshot) && snapshot.length === 3 ? snapshot[2] : undefined
  if (
    state &&
    (operation === Operation.Create || operation === Operation.Merge)
  )
    state.input = payloads
  const attachedHeader =
    state && (operation === Operation.Create || operation === Operation.Merge)
      ? 1
      : 0
  const configuration =
    operation === Operation.Create && end !== undefined ? 2 : 0
  const count = inputSize(operation, value, at) + configuration + attachedHeader
  let pointer = count ? module._runtime_reserve(count) : 0
  const heap = module.HEAPU32,
    base = (pointer >>> 2) + attachedHeader
  if (attachedHeader)
    heap[pointer >>> 2] = Array.isArray(payloads) ? payloads.length : 0
  // UINT32_MAX represents omitted local range bounds, resolved against native length.
  const absent = 0xffffffff
  let a0 = 0,
    a1 = 0,
    a2 = 0
  let footage: ReadonlyArray<unknown> | string | undefined
  if (operation === Operation.Replace) {
    a0 = (value as unknown[] | string).length
    if (state && !validation) {
      attachment = selectAttachment(
        state,
        id,
        (at as number | undefined) ?? 0,
        attachment
      )
    }
    a1 = a0 ? contents.push(value as unknown[] | string) - 1 : contents.length
    if (state && a0) bindAttachment(state, a1, attachment)
    if (typeof value === 'string') a0 += 0x80000000
    a2 = (at as number | undefined) ?? absent
    pointer = (end as number | undefined) ?? absent
  } else if (operation === Operation.Remove) {
    a0 = (value as number | undefined) ?? absent
    a1 = (at as number | undefined) ?? absent
    a2 = contents.length
  } else if (operation === Operation.Retire) {
    a0 = value as number
  } else {
    a0 = operation === Operation.Create ? (value as number) : 0
    const sequence = operation === Operation.Create ? at : value
    // Hydration trusts numeric lanes; merge validates lanes from external retained state.
    const valid =
      Array.isArray(sequence) &&
      (sequence.length === 2 ||
        (state && sequence.length === 3 && Array.isArray(sequence[2]))) &&
      (Array.isArray(sequence[0]) ||
        sequence[0] instanceof Uint32Array ||
        sequence[0] instanceof Uint8Array) &&
      (Array.isArray(sequence[1]) || typeof sequence[1] === 'string') &&
      (operation === Operation.Create ||
        sequence[0] instanceof Uint32Array ||
        sequence[0] instanceof Uint8Array ||
        sequence[0].every(
          (word: number) => typeof word === 'number' && word === word >>> 0
        ))
    a2 = valid ? 1 : 0
    if (configuration) {
      const tuple = end as TupleParams
      heap[base] = tuple.enabled ? 1 : 0
      heap[base + 1] = tuple.maxLength ?? absent
      a2 |= 2
    }
    if (valid) {
      const words = sequence[0] as ArrayLike<number>
      if (words instanceof Uint8Array) {
        heap[base + configuration] = words.length
        module.HEAPU8.set(words, (base + configuration + 1) * 4)
        a2 |= 8
      } else heap.set(words, base + configuration)
      a1 = contents.length
      if (typeof sequence[1] === 'string') {
        if (stringEncode) {
          footage = sequence[1]
          a2 |= 4
        } else footage = sequence[1].split('')
      } else footage = sequence[1]
    }
  }

  const resultPointer = module._runtime_dispatch(
    operation |
      (binaryEncode ? 128 : 0) |
      (state ? 64 : 0) |
      (operation === Operation.Replace &&
      state &&
      !Object.is(state.values?.[state.last], attachment)
        ? 32
        : 0),
    id,
    a0,
    a1,
    a2,
    pointer,
    count
  )
  if (
    state &&
    operation === Operation.Replace &&
    (value as unknown[] | string).length
  )
    state.last = a1
  if (
    state &&
    operation === Operation.Create &&
    (attachment as AttachmentOptions | undefined)?.inherited === undefined &&
    module.HEAPU32[(resultPointer >>> 2) + 14] & 2
  )
    state.inherited = !!(module.HEAPU32[(resultPointer >>> 2) + 14] & 1)
  if (footage !== undefined) {
    // Native parsing counts only positive roots. Each binds the same flat array
    // at its own native content_start; JavaScript never walks snapshot coordinates.
    const roots = module.HEAPU32[(resultPointer >>> 2) + 11]
    const count = roots & 0x80000000 ? 1 : roots
    if (operation === Operation.Create && count) {
      const table = new Array<Bindings[number]>(count + 1) as Bindings
      table[0] = undefined
      table.fill(footage, 1)
      if (state) table.attachments = contents.attachments
      bindings[id] = table
    } else {
      contents.length += count
      contents.fill(footage, a1)
    }
  }
  return readResult(
    operation,
    id,
    resultPointer,
    stringEncode,
    binaryEncode
  ) as T
}
/** Consumes borrowed native output before another call may overwrite its storage. */
function readResult(
  operation: Opcode,
  id: number,
  pointer: number,
  stringEncode?: boolean,
  binaryEncode?: boolean
): unknown {
  let heap = module.HEAPU32
  const header = pointer >>> 2,
    content = bindings[id]!,
    state = attachmentState(content)
  if (state) {
    if (operation !== Operation.Sequence) {
      for (
        let i = heap[header + 12] >>> 2, end = i + heap[header + 13] * 2;
        i < end;
        i += 2
      )
        bindAttachment(state, heap[i], state.input?.[heap[i + 1] - 1])
      state.input = undefined
      for (
        let i = heap[header + 9] >>> 2, end = i + heap[header + 10] * 4;
        i < end;
        i += 4
      )
        bindAttachment(state, heap[i], state.values?.[heap[i + 1]])
      for (
        let i = heap[header + 7] >>> 2, end = i + heap[header + 8] * 7;
        i < end;
        i += 7
      ) {
        const prefix = state.values?.[heap[i + 6]]
        const value =
          prefix === undefined ? state.values?.[heap[i + 1]] : prefix
        bindAttachment(state, heap[i], value)
        bindAttachment(state, heap[i + 1], value)
        if (operation === Operation.Insert || operation === Operation.Replace)
          state.last = heap[i]
      }
    }
  }
  // Header: kind, release pointer/count, primary pointer/count, secondary pointer/count,
  // append pointer/count, copy pointer/count, consumed token, binding count or snapshot state.
  const kind = heap[header],
    p0 = heap[header + 3],
    n0 = heap[header + 4],
    p1 = heap[header + 5],
    n1 = heap[header + 6]
  if (
    kind === 6 &&
    heap[header + 2] === 0 &&
    heap[header + 8] === 0 &&
    heap[header + 10] === 0
  )
    return
  if (
    kind === 4 &&
    n0 === 0 &&
    n1 === 0 &&
    heap[header + 8] === 0 &&
    heap[header + 10] === 0
  ) {
    let at = heap[header + 1] >>> 2
    const end = at + heap[header + 2] * 3
    // Empty results discard whole input bindings; no spans are consumed.
    for (; at < end; at += 3) {
      const token = heap[at]
      content[token] = undefined
      if (state?.values) state.values[token] = undefined
    }
    while (content.length > 1 && content[content.length - 1] === undefined)
      content.pop()
    if (state?.values) {
      state.values.length = content.length
      if (content.length <= 1) state.values = undefined
    }
    return [[]]
  }
  let result: unknown
  // Native replay is already applied; complete Footage updates before reporting encoding failure.
  let encodingFailure: unknown
  switch (kind) {
    case 0:
      break
    case 2:
      result = readGossip(content, p0, n0, state)
      break
    case 4: {
      const changes: unknown[] = []
      for (let at = p0 >>> 2, end = at + n0 * 5; at < end; at += 5) {
        if (heap[at + 4] === 0) {
          changes.push([heap[at], heap[at + 1]])
          continue
        }
        const span = at + 2,
          source = content[heap[span]]
        let items: unknown
        if (stringEncode) {
          try {
            items = readText(content, span * 4, 1, 'Splice')
          } catch (error) {
            encodingFailure = error
          }
        } else
          items =
            typeof source !== 'string' &&
            heap[span + 1] === 0 &&
            (source == null || source.length === heap[span + 2])
              ? (source ?? new Array<unknown>(heap[span + 2]))
              : readValues(content, span * 4, 1)
        const attachment = state?.values?.[heap[span]]
        changes.push(
          attachment === undefined
            ? [heap[at], heap[at + 1], items]
            : [heap[at], heap[at + 1], items, attachment]
        )
      }
      result = n1 ? [changes, readGossip(content, p1, n1, state)] : [changes]
      break
    }
    case 5: {
      let attachments: unknown[] | undefined
      if (state) {
        let count = 0
        if (state.values && heap[header + 13]) {
          const values: unknown[] = [],
            indices = new Map<unknown, number>()
          const roots = heap[header + 13],
            root = heap[header + 12] >>> 2
          let input = 0
          for (let i = 0; i < roots; ++i) {
            const value = state.values[heap[root + i]]
            let index = 0
            if (value !== undefined) {
              index = indexPayload(values, indices, value)
            }
            if (!input && index !== 1) {
              input = module._runtime_reserve(roots) >>> 2
              heap = module.HEAPU32
              heap.fill(1, input, input + i)
            }
            if (input) heap[input + i] = index
          }
          if (values.length) {
            attachments = values
            // A shared payload needs no index list; words record it as the default.
            if (input) count = roots
          }
        }
        module._runtime_snapshot_attachments(
          +state.inherited,
          count,
          attachments?.length ?? 0,
          binaryEncode ? 1 : 0
        )
        heap = module.HEAPU32
      }
      const wordsPointer = heap[header + 3],
        wordsCount = heap[header + 4]
      // A literal allocation site keeps compact words in integer elements
      // independently of full uint32 Gossip's double-element feedback.
      let metadata: number[] | Uint8Array
      if (binaryEncode) metadata = readBytes(wordsPointer, wordsCount)
      else if (wordsCount > 0 && heap[wordsPointer >>> 2] === 0) {
        metadata = [0]
        metadata.length = wordsCount
        for (let i = 0, at = wordsPointer >>> 2; i < wordsCount; ++i)
          metadata[i] = heap[at + i]
      } else metadata = readWords(wordsPointer, wordsCount)
      if (stringEncode) {
        return [
          metadata,
          readText(content, p1, n1),
          ...(attachments ? [attachments] : []),
        ]
      }
      const span = p1 >>> 2,
        token = heap[span]
      const footageState = heap[header + 11] >>> 2
      // A full private or retained span can back multiple snapshots. Native
      // ownership is revoked at export, so later edits will first detach it.
      const shared =
        n1 === 1 &&
        heap[span + 1] === 0 &&
        content[token]?.length === heap[span + 2] &&
        !!footageState &&
        (heap[footageState] & 0xff) !== 0
      if (shared && (heap[footageState] & 0xff) !== 3) {
        content[token] = content[token]!.slice()
        heap[footageState] = (heap[footageState] & 0xffffff00) | 3
      }
      // Snapshot export has no deferred Footage mutations to consume below.
      return [
        metadata,
        shared ? content[token] : readValues(content, p1, n1, true),
        ...(attachments ? [attachments] : []),
      ]
    }
    case 6:
      break
    case 7: {
      if (p0 === 1)
        throw new SequencerError(
          'PROJECTION_DESTROYED',
          'Projection has been destroyed.'
        )
      // Resolve the public method name only on failure; successful calls do no extra work.
      let name = ''
      for (const method in Operation)
        if (Operation[method as keyof typeof Operation] === operation) {
          name = method
          break
        }
      throw new SequencerError(
        'NATIVE_OPERATION_FAILED',
        operation === Operation.Create
          ? 'Projection initialization failed.'
          : `Projection.${name.toLowerCase()}() failed in the native runtime.`
      )
    }
  }

  // Splices retain the input spans' original offsets. Rebase private bindings only
  // after those spans have been read, before applying appends and masked-slot releases.
  for (
    let at = heap[header + 9] >>> 2, end = at + heap[header + 10] * 4;
    at < end;
    at += 4
  ) {
    const token = heap[at],
      source = heap[at + 1],
      start = heap[at + 2],
      count = heap[at + 3]
    content[token] = content[source]?.slice(start, start + count) ?? null
  }
  for (
    let at = heap[header + 7] >>> 2, end = at + heap[header + 8] * 7;
    at < end;
    at += 7
  ) {
    const target = heap[at],
      source = content[heap[at + 1]],
      start = heap[at + 2],
      count = heap[at + 3],
      offset = heap[at + 4] & 0x7fffffff,
      base = heap[at + 5],
      prefix = heap[at + 6]
    if (content[prefix] == null && source == null) continue
    let footage = content[prefix] as unknown[] | string | null | undefined
    if (heap[at + 4] & 0x80000000 || footage == null) {
      footage =
        footage?.slice(base, base + offset) ?? new Array<unknown>(offset)
      content[target] = footage
    }
    if (typeof footage === 'string') {
      if (
        typeof source === 'string' &&
        footage.length === offset &&
        start + count <= source.length
      ) {
        content[target] = footage + source.slice(start, start + count)
        continue
      }
      content[target] = footage = footage.split('')
    }
    if (footage!.length < offset) footage!.length = offset
    if (
      source &&
      typeof source !== 'string' &&
      start === 0 &&
      count === source.length &&
      count <= 4096
    )
      footage!.push.apply(footage, source as unknown[])
    else for (let i = 0; i < count; ++i) footage!.push(source?.[start + i])
  }
  // Deferred releases run last so returned Gossip and Splices retain their values.
  let trim = false
  for (
    let at = heap[header + 1] >>> 2, end = at + heap[header + 2] * 3;
    at < end;
    at += 3
  ) {
    const token = heap[at],
      start = heap[at + 1],
      count = heap[at + 2]
    if (count === 0) {
      trim = true
      if (state?.values) state.values[token] = undefined
      if (token === content.length - 1) {
        content.pop()
      } else {
        content[token] = undefined
      }
    } else if (count === 1) {
      const footage = content[token]
      if (footage && typeof footage !== 'string' && start < footage.length)
        (footage as unknown[])[start] = undefined
    } else
      (typeof content[token] === 'string'
        ? undefined
        : (content[token] as unknown[] | undefined)
      )?.fill(undefined, start, start + count)
  }
  if (trim) {
    while (content.length > 1 && content[content.length - 1] === undefined)
      content.pop()
  }
  if (state?.values) {
    state.values.length = content.length
    if (content.length <= 1) state.values = undefined
  }
  if (encodingFailure) throw encodingFailure
  return result
}
/** Memory diagnostics for retained native and JavaScript state. */
export const runtime = { memory }

/** Returns half-open ranges using the same native spans as Footage reads. */
export function attachments(
  id: number,
  start = 0,
  end = 0xffffffff
): [number, number, unknown][] {
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const state = attachmentState(bindings[id]!)
  const result: [number, number, unknown][] = []
  if (!state) return result
  const pointer = module._runtime_values(id, start, end) >>> 2
  if (!pointer)
    throw new SequencerError(
      'NATIVE_OPERATION_FAILED',
      'Projection.attachments() failed in the native runtime.'
    )
  const heap = module.HEAPU32
  let position = start
  for (
    let i = heap[pointer] >>> 2, end = i + heap[pointer + 1] * 3;
    i < end;
    i += 3
  ) {
    const value = state.values?.[heap[i]],
      count = heap[i + 2]
    if (value !== undefined) {
      const last = result[result.length - 1]
      if (last && last[1] === position && Object.is(last[2], value))
        last[1] += count
      else result.push([position, position + count, value])
    }
    position += count
  }
  return result
}
