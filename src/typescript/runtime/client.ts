import module from '../wasm/index.js'
import { SequencerError } from '../errors/class.js'
import { isAcknowledgement, isInsertion, isSequence } from './validation.js'
import { preparation } from './preparation.js'
import type { Projection } from '../class.js'
import { Operation, type Opcode } from './protocol.js'
import type {
  Attachments,
  Editor,
  Footage,
  Frame,
  Mode,
  Sequence,
  Strip,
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
  const w = value[1]
  return w instanceof Uint8Array && w[0] === 255 && w[1] === 3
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
/** Copies encoded bytes before the shared native output can be reused. */
function readBytes(pointer: number, count: number): Uint8Array {
  return module.HEAPU8.slice(pointer, pointer + count)
}
/** Joins byte output descriptors with retained JavaScript Footage references. */
function readGossip(
  content: Bindings,
  pointer: number,
  count: number,
  state?: AttachmentState
): unknown[] {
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

/** Estimates retained array slots, optionally including text code units. */
function memory(includeText = true): {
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
    for (const footage of content)
      if (typeof footage === 'string') {
        if (includeText) strings.add(footage)
      } else if (footage) arrays.add(footage)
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
 * @param projection Projection whose collection may release the handle.
 * @param actorID Actor used for Acknowledgements.
 * @param sequence Optional trusted retained state.
 * @returns Native handle, registered only after successful hydration.
 */
export function create<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  actorID: number,
  sequence?: unknown,
  maxLength?: number
): number {
  // Seed once per runtime; individual Projections receive fresh native Session clocks.
  if (nextProjection === 0)
    module._runtime_seed(crypto.getRandomValues(new Uint32Array(1))[0])
  const id = free.pop() ?? nextProjection++
  projection.wasmRef = id
  bindings[id] = [null]
  try {
    const encoded = attachmentSnapshot(sequence)
    if (projection.attachmentConfig || encoded) {
      const state: AttachmentState = {
        values: undefined,
        inherited: !!projection.attachmentConfig?.inheritance,
        last: 0,
        input: undefined,
      }
      if (attachmentOwners === undefined) {
        attachmentOwners = new WeakMap()
        attachmentState = (content) => content.attachments?.deref()
      }
      attachmentOwners.set(projection, state)
      bindings[id]!.attachments = new WeakRef(state)
    }
    if (sequence === undefined)
      module._runtime_create(
        id,
        actorID,
        projection.mode === 'tuple' ? 1 : 0,
        maxLength ?? 0xffffffff
      )
    else call(Operation.Create, projection, actorID, sequence, maxLength)
  } catch (error) {
    // Failed hydration must release both sides before this handle can be reused.
    release(id)
    throw error
  }
  finalizer.register(projection, id, projection)
  return id
}
/** Releases a live handle and cancels its owner's collection callback. */
export function destroy<F, M extends Mode, A>(
  projection: Projection<F, M, A>
): void {
  finalizer.unregister(projection)
  if (attachmentOwners !== undefined) {
    const state = attachmentOwners.get(projection)
    if (state !== undefined) {
      if (state.values !== undefined) state.values = undefined
      if (state.input !== undefined) state.input = undefined
      attachmentOwners.delete(projection)
    }
  }
  release(projection.wasmRef)
}
/** Returns a fully cleared handle to the free list exactly once. */
function release(id: number): void {
  if (!bindings[id]) return
  module._runtime_dispatch(Operation.Destroy, id, 0, 0, 0, 0, 0)
  bindings[id] = undefined
  free.push(id)
}
/** Reads the maintained Frame count through the dedicated scalar export. */
export function length<F, M extends Mode, A>(
  projection: Projection<F, M, A>
): number {
  const id = projection.wasmRef
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  return module._runtime_length(id) >>> 0
}
/** Resolves one visible Frame natively, then reads its JavaScript binding slot. */
export function frame<
  F,
  M extends Mode,
  A,
  WithAttachment extends boolean = false,
>(
  projection: Projection<F, M, A>,
  at: number,
  withAttachment?: WithAttachment
): Frame<F, A, WithAttachment> {
  const id = projection.wasmRef
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const pointer = module._runtime_value(id, at) >>> 2
  if (!pointer)
    return (withAttachment ? [undefined] : undefined) as Frame<
      F,
      A,
      WithAttachment
    >
  // Native allocation may grow memory; acquire the current view after the call.
  const heap = module.HEAPU32
  const content = bindings[id]!,
    token = heap[pointer]
  const value = content[token]?.[heap[pointer + 1]] as F | undefined
  if (!withAttachment) return value as Frame<F, A, WithAttachment>
  const attachment = attachmentState(content)?.values?.[token]
  return (attachment === undefined ? [value] : [value, attachment]) as Frame<
    F,
    A,
    WithAttachment
  >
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
          ? readText(content, pointer, count, 'Projection.strip()')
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
      'Projection.strip() Footage could not be encoded as a string.',
      { cause }
    )
  }
  if (segment && stringEncode && backing > (segment[0] as string).length * 2)
    segment[0] = (' ' + segment[0]).slice(1)
  return result
}
/** Reads an inclusive visible range without mutation descriptors or input storage. */
export function strip<
  F,
  M extends Mode,
  A,
  WithAttachments extends boolean = false,
>(
  projection: Projection<F, M, A>,
  start?: number,
  end?: number,
  withAttachments?: WithAttachments
): Strip<F, M extends 'text' ? true : false, A, WithAttachments> {
  const id = projection.wasmRef,
    stringEncode = projection.mode === 'text'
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
      'Projection.strip() failed in the native runtime.'
    )
  const heap = module.HEAPU32
  const spans = heap[pointer],
    count = heap[pointer + 1]
  if (!count)
    return (withAttachments ? [] : stringEncode ? '' : []) as Strip<
      F,
      M extends 'text' ? true : false,
      A,
      WithAttachments
    >
  const content = bindings[id]!
  if (withAttachments)
    return readAttachedValues(content, spans, count, stringEncode) as Strip<
      F,
      M extends 'text' ? true : false,
      A,
      WithAttachments
    >
  if (stringEncode)
    return readText(content, spans, count, 'Projection.strip()') as Strip<
      F,
      M extends 'text' ? true : false,
      A,
      WithAttachments
    >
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
      ) as Strip<F, M extends 'text' ? true : false, A, WithAttachments>
  }
  return readValues(content, spans, count) as Strip<
    F,
    M extends 'text' ? true : false,
    A,
    WithAttachments
  >
}
/** Exports native spans directly, with optional string Footage assembled in JavaScript. */
export function sequence<F, M extends Mode, A>(
  projection: Projection<F, M, A>
): Sequence<F, M, A> {
  const id = projection.wasmRef
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  return [
    projection.id,
    ...(readResult(
      Operation.Sequence,
      id,
      module._runtime_dispatch(
        Operation.Sequence | (attachmentState(bindings[id]!)?.values ? 64 : 0),
        id,
        0,
        0,
        0,
        0,
        0
      ),
      projection.mode === 'text'
    ) as unknown[]),
  ] as unknown as Sequence<F, M, A>
}
/** Authors trusted local Frames through the dedicated six-word result path. */
export function insert<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  values: Footage<F, M>,
  at: number,
  attachment?: A,
  resolved = false
): unknown {
  const id = projection.wasmRef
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
      : (selectAttachment(state, id, at, attachment) as A | undefined)
    options = 64 | (Object.is(state.values?.[state.last], attachment) ? 0 : 32)
  }
  if (
    !resolved &&
    (projection.isValidFootage || projection.attachmentConfig?.validator)
  ) {
    validateLocal(projection, values, at, attachment)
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
    module._runtime_insert_binary(id, count, incoming, at, options) >>> 2
  const heap = module.HEAPU32
  const token = heap[pointer + 6]
  // An extension reads its suffix directly; only retained or general results need a binding.
  if (!token || token === 0xffffffff) content.push(values)
  // Tuple batches contain one canonical Insertion per stable index.
  if (token === 0xffffffff)
    return readResult(Operation.Insert, id, heap[pointer + 7], undefined)
  const coordinates = readBytes(heap[pointer], heap[pointer + 1])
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
export function group<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  edit: (editor: Editor<F, A>) => void
): Array<
  Uint8Array | [Uint8Array, (ReadonlyArray<F | undefined> | string)?, unknown?]
> {
  const id = projection.wasmRef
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
  let firstGossip:
    | Array<
        | Uint8Array
        | [Uint8Array, (ReadonlyArray<F | undefined> | string)?, unknown?]
      >
    | undefined
  let active = true,
    owner: Projection<F, M, A> | undefined = projection,
    text = '',
    parts: Array<ReadonlyArray<F | undefined> | string> | undefined,
    size = 0
  const mutate = (
    operation: Opcode,
    values?: ReadonlyArray<F | undefined> | string,
    start?: number,
    end?: number,
    attachment?: unknown
  ) => {
    if (!active) throw new SequencerError('BATCH_CLOSED', 'Batch has finished.')
    const projection = owner!,
      id = projection.wasmRef
    if (id < 0)
      throw new SequencerError(
        'PROJECTION_DESTROYED',
        'Projection has been destroyed.'
      )
    const contentBefore = bindings[id]
    if (values !== undefined && values.length) {
      if (state)
        attachment = selectAttachment(state, id, start ?? 0, attachment)
      if (projection.isValidFootage || projection.attachmentConfig?.validator) {
        validateLocal(projection, values, start ?? 0, attachment)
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
            projection,
            values! as Footage<F, M>,
            start!,
            attachment as A,
            true
          ) as Array<
            | Uint8Array
            | [Uint8Array, (ReadonlyArray<F | undefined> | string)?, unknown?]
          >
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
          'Projection.group() could not start.'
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
        'Projection.group() failed in the native runtime.'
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
        'Projection.group() could not finish.'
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
    let footage: ReadonlyArray<F | undefined> | string = text
    if (parts !== undefined) {
      if (parts.length === 1) footage = parts[0]
      else {
        const joined: Array<F | string | undefined> = []
        for (const part of parts)
          for (let i = 0; i < part.length; ++i) joined.push(part[i])
        footage = joined as Array<F | undefined>
      }
    }
    return [
      [words, footage, ...(outgoing?.length ? [outgoing] : [])],
    ] as unknown as Array<
      | Uint8Array
      | [Uint8Array, (ReadonlyArray<F | undefined> | string)?, unknown?]
    >
  } finally {
    active = false
    owner = undefined
    text = ''
    parts = undefined
    firstGossip = undefined
    outgoing = undefined
    outgoingIndices = undefined
    state = undefined
    if (handle) module._runtime_batch_end(handle, 0)
  }
}

/** Applies each incoming entry independently after native and application validation. */
export function apply<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  gossip: unknown
): unknown {
  const id = projection.wasmRef
  if (id < 0 || !bindings[id]) throw new SequencerError('PROJECTION_DESTROYED')
  if (!Array.isArray(gossip) || gossip[0] !== projection.id) return undefined
  const changes: unknown[] = [],
    outgoing: unknown[] = []
  let accepted = gossip.length === 1
  for (let at = 1; at < gossip.length; ++at) {
    const entry = gossip[at]
    const table: Bindings | undefined = bindings[id]
    const valid =
      entry instanceof Uint8Array
        ? isAcknowledgement(entry)
        : isInsertion(entry, projection)
    if (bindings[id] !== table) throw new SequencerError('PROJECTION_DESTROYED')
    if (!valid) {
      if (preparation) module._runtime_drop(module.HEAPU32[preparation])
      continue
    }
    const result = continueIncoming(projection, id, entry, false)
    if (!result) continue
    accepted = true
    for (const change of result[0]) changes.push(change)
    if (result[1]) for (const entry of result[1]) outgoing.push(entry)
  }
  return accepted
    ? outgoing.length
      ? [changes, [projection.id, ...outgoing]]
      : [changes]
    : undefined
}

/** Merges a whole validated snapshot, without copying its Cues a second time. */
export function merge<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  snapshot: unknown
): unknown {
  const id = projection.wasmRef
  if (id < 0 || !bindings[id]) throw new SequencerError('PROJECTION_DESTROYED')
  const table = bindings[id]
  const valid = isSequence(snapshot, projection)
  if (bindings[id] !== table) throw new SequencerError('PROJECTION_DESTROYED')
  if (!valid) {
    if (preparation) module._runtime_drop(module.HEAPU32[preparation])
    return undefined
  }
  const result = continueIncoming(projection, id, snapshot, true)
  if (result?.[1]) result[1] = [projection.id, ...result[1]]
  return result
}

/** Binds opaque values to decoded native offsets, then consumes the preparation. */
function continueIncoming<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  id: number,
  entry: unknown,
  snapshot: boolean
): [unknown[], unknown[]?] | undefined {
  const view = preparation,
    generation = module.HEAPU32[view]
  let heap = module.HEAPU32
  const table = bindings[id]!,
    first = table.length,
    state = attachmentState(table)
  const offset = snapshot ? 1 : 0
  const packet = Array.isArray(entry) ? entry : undefined
  const source = packet?.[offset + 1] as
    ReadonlyArray<unknown> | string | undefined
  const attachment = packet?.[offset + 2]
  const pooled = !!(heap[view + 3] & 1),
    singleText = !!(heap[view + 3] & 2)
  const pointer = module._runtime_continue(
    id,
    generation,
    first,
    state ? 64 : 0
  )
  if (!module.HEAPU32[pointer >>> 2]) return undefined
  heap = module.HEAPU32
  if (state) state.input = pooled ? attachment : undefined
  let sourceOffset = 0
  for (
    let at = heap[view + 1] >>> 2, end = at + heap[view + 2] * 9;
    at < end;
    at += 9
  ) {
    const diff = heap[at + 5] | 0
    if (diff <= 0) continue
    if (heap[at + 6]) {
      const token = heap[at + 6]
      table[token] = singleText
        ? ((source as string | undefined)?.slice(
            sourceOffset,
            sourceOffset + diff
          ) ?? null)
        : (source ?? null)
      if (state && !pooled) bindAttachment(state, token, attachment)
    }
    sourceOffset += diff
  }
  const result = readResult(
    snapshot ? Operation.Merge : Operation.Apply,
    id,
    pointer,
    projection.mode === 'text'
  ) as [unknown[], unknown[]?]
  if (projection.mode === 'tuple')
    result[0] = (result[0] as unknown[][]).map((change) => [
      change[0],
      (change[2] as unknown[] | undefined)?.[0],
    ])
  return result
}
/** Executes general ABI operations while leaving all Frame resolution to WASM. */
export function call<F, M extends Mode, A>(
  operation: Exclude<
    Opcode,
    | typeof Operation.Apply
    | typeof Operation.Merge
    | typeof Operation.Insert
    | typeof Operation.Sequence
    | typeof Operation.Destroy
  >,
  projection: Projection<F, M, A>,
  value?: unknown,
  at?: unknown,
  end?: unknown,
  attachment?: unknown
): unknown {
  const id = projection.wasmRef,
    stringEncode = projection.mode === 'text',
    validation =
      projection.isValidFootage || projection.attachmentConfig?.validator
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const contents = bindings[id]!
  const state = attachmentState(contents)
  if (validation) {
    if (operation === Operation.Replace) {
      if (state)
        attachment = selectAttachment(
          state,
          id,
          (at as number | undefined) ?? 0,
          attachment
        )
      validateLocal(
        projection,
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
  }
  const snapshot = operation === Operation.Create ? at : undefined
  const payloads =
    Array.isArray(snapshot) && snapshot.length === 4 ? snapshot[3] : undefined
  if (state && operation === Operation.Create) state.input = payloads
  const attachedHeader = state && operation === Operation.Create ? 1 : 0
  const configuration =
    operation === Operation.Create && projection.mode === 'tuple' ? 2 : 0
  const count =
    (operation === Operation.Create &&
    Array.isArray(snapshot) &&
    snapshot[1] instanceof Uint8Array
      ? 1 + Math.ceil(snapshot[1].length / 4)
      : 0) +
    configuration +
    attachedHeader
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
    // Trusted hydration binds application values without running incoming predicates.
    const valid =
      Array.isArray(sequence) &&
      (sequence.length === 3 ||
        (state && sequence.length === 4 && Array.isArray(sequence[3]))) &&
      sequence[1] instanceof Uint8Array &&
      (Array.isArray(sequence[2]) || typeof sequence[2] === 'string')
    a2 = valid ? 1 : 0
    if (configuration) {
      heap[base] = 1
      heap[base + 1] = (end as number | undefined) ?? absent
      a2 |= 2
    }
    if (valid) {
      const cues = sequence[1]
      heap[base + configuration] = cues.length
      module.HEAPU8.set(cues, (base + configuration + 1) * 4)
      a2 |= 8
      a1 = contents.length
      if (typeof sequence[2] === 'string') {
        if (stringEncode) {
          footage = sequence[2]
          a2 |= 4
        } else footage = sequence[2].split('')
      } else footage = sequence[2]
    }
  }

  const resultPointer = module._runtime_dispatch(
    operation |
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
    projection.attachmentConfig?.inheritance === undefined &&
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
  return readResult(operation, id, resultPointer, stringEncode)
}
/** Consumes borrowed native output before another call may overwrite its storage. */
function readResult(
  operation: Opcode,
  id: number,
  pointer: number,
  stringEncode?: boolean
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
          attachments?.length ?? 0
        )
        heap = module.HEAPU32
      }
      const wordsPointer = heap[header + 3],
        wordsCount = heap[header + 4]
      const metadata = readBytes(wordsPointer, wordsCount)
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
export function attachments<F, M extends Mode, A>(
  projection: Projection<F, M, A>,
  start = 0,
  end = 0xffffffff
): Attachments<A> {
  const id = projection.wasmRef
  if (id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const state = attachmentState(bindings[id]!)
  const result: Array<number | A> = []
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
    const value = state.values?.[heap[i]] as A | undefined,
      count = heap[i + 2]
    if (value !== undefined) {
      const last = result.length - 3
      if (
        last >= 0 &&
        result[last + 1] === position &&
        Object.is(result[last + 2], value)
      )
        result[last + 1] = position + count
      else result.push(position, position + count, value)
    }
    position += count
  }
  return result
}
