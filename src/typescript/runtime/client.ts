import module from '../wasm/index.js'
import { SequencerError } from '../errors/class.js'
import {
  isAcknowledgement,
  isInsertion,
  isSequence,
  preparation,
  incoming,
  domains,
} from './validation.js'
import type { Autonymous } from '@sovereignbase/utils'
import type { Projection } from '../class.js'
import { Operation, type Opcode } from './protocol.js'
import type {
  Attachments,
  Change,
  Editor,
  FootageResult,
} from '../types/runtime.js'
import type { Footage, Gossip, Sequence } from '../types/data.js'
import type { Configuration, Mode } from '../types/parameters.js'
import type { ShortIdentifier } from './identifier.js'

/** Footage bindings: undefined is released; null retains missing application content. */
type AttachmentState = {
  values: unknown[] | undefined
  inherited: boolean
  last: number
  input: readonly unknown[] | undefined
}
type Bindings = Array<ReadonlyArray<unknown> | string | null | undefined> & {
  attachments?: WeakRef<AttachmentState>
  mapState?: { keys: Map<Autonymous, number>; positions: Autonymous[] }
  batch?: LocalBatch
}
type LocalBatch = {
  handle: number
  depth: number
  timer?: ReturnType<typeof setTimeout>
  text: string
  parts: ReadonlyArray<unknown>[]
  values: unknown[]
  annotations: unknown[]
  indices?: Map<unknown, number>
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
function initializeAttachments<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  table: Bindings,
  inherited = false
): AttachmentState {
  const state: AttachmentState = {
    values: undefined,
    inherited,
    last: 0,
    input: undefined,
  }
  if (!attachmentOwners) {
    attachmentOwners = new WeakMap()
    attachmentState = (content) => content.attachments?.deref()
  }
  attachmentOwners.set(projection, state)
  table.attachments = new WeakRef(state)
  return state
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

/**
 * ███╗   ███╗███████╗███╗   ███╗ ██████╗ ██████╗ ██╗   ██╗
 * ████╗ ████║██╔════╝████╗ ████║██╔═══██╗██╔══██╗╚██╗ ██╔╝
 * ██╔████╔██║█████╗  ██╔████╔██║██║   ██║██████╔╝ ╚████╔╝
 * ██║╚██╔╝██║██╔══╝  ██║╚██╔╝██║██║   ██║██╔══██╗  ╚██╔╝
 * ██║ ╚═╝ ██║███████╗██║ ╚═╝ ██║╚██████╔╝██║  ██║   ██║
 * ╚═╝     ╚═╝╚══════╝╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝
 */

/** Reads string spans, preserving NUL code units for missing Footage. */
function readText(
  content: Bindings,
  pointer: number,
  count: number,
  snapshot = false
): string {
  const heap = module.HEAPU32
  let text = ''
  let backingLength = 0
  if (count === 1) {
    const at = pointer >>> 2,
      source = content[heap[at]] as string | null | undefined
    if (source != null && heap[at + 1] + heap[at + 2] <= source.length) {
      if (heap[at + 1] === 0 && heap[at + 2] === source.length) return source
      const part = source.slice(heap[at + 1], heap[at + 1] + heap[at + 2])
      // Detach a short checkpoint from a much larger string backing.
      return snapshot && source.length > part.length * 2
        ? (' ' + part).slice(1)
        : part
    }
  }
  for (let at = pointer >>> 2, end = at + count * 3; at < end; at += 3) {
    const source = content[heap[at]] as string | null | undefined,
      start = heap[at + 1],
      length = heap[at + 2]
    if (source != null) {
      if (snapshot) backingLength = Math.max(backingLength, source.length)
      const part = source.slice(start, start + length)
      text += part
      if (part.length < length) text += '\0'.repeat(length - part.length)
    } else text += '\0'.repeat(length)
  }
  return backingLength > text.length * 2 ? (' ' + text).slice(1) : text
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
      source = content[heap[begin]] as
        ReadonlyArray<unknown> | null | undefined,
      start = heap[begin + 1],
      size = heap[begin + 2]
    if (source && start + size <= source.length)
      return source.slice(start, start + size)
  }
  const heap = module.HEAPU32
  const begin = pointer >>> 2,
    end = begin + count * 3
  if (sequence && count > 1) {
    // Adjacent native spans sharing a source can be copied together, regardless
    // of which runtime fragments produced them. Snapshot order stays unchanged.
    const parts: unknown[][] = []
    for (let at = begin; at < end;) {
      const source = content[heap[at]] as
          ReadonlyArray<unknown> | null | undefined,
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
      if (source && start + size <= source.length)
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
function readGossip<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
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
      const source = content[heap[at + 3]]
      const offset = tuple ? heap[(heap[at + 1] - 4) >>> 2] : 0
      if (projection.mode === 'map' || projection.mode === 'value') {
        entries.push(
          projection.mode === 'map'
            ? [coordinates, source, content.mapState!.positions[offset]]
            : source === undefined
              ? [coordinates]
              : [coordinates, source]
        )
        continue
      }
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

/** Groups values by attachment in one pass over native spans and Frame values. */
function readAttachedValues(
  content: Bindings,
  pointer: number,
  count: number,
  textMode: boolean
): [unknown[] | string, unknown?][] {
  const attachments = attachmentState(content)?.values
  if (!attachments)
    return [
      [
        textMode
          ? readText(content, pointer, count)
          : readValues(content, pointer, count),
      ],
    ]
  const heap = module.HEAPU32,
    result: [unknown[] | string, unknown?][] = []
  let segment: [unknown[] | string, unknown?] | undefined,
    backing = 0
  for (let at = pointer >>> 2, end = at + count * 3; at < end; at += 3) {
    const source = content[heap[at]],
      start = heap[at + 1],
      size = heap[at + 2],
      attachment = attachments[heap[at]]
    if (!segment || !Object.is(segment[1], attachment)) {
      if (segment && textMode && backing > (segment[0] as string).length * 2)
        segment[0] = (' ' + segment[0]).slice(1)
      segment =
        attachment === undefined
          ? [textMode ? '' : []]
          : [textMode ? '' : [], attachment]
      result.push(segment)
      backing = 0
    }
    if (textMode) {
      backing = Math.max(backing, source?.length ?? 0)
      const part =
        (source as string | null | undefined)?.slice(start, start + size) ?? ''
      segment[0] += part
      if (part.length < size) segment[0] += '\0'.repeat(size - part.length)
    } else
      for (let i = 0; i < size; ++i)
        (segment[0] as unknown[]).push(source?.[start + i])
  }
  if (segment && textMode && backing > (segment[0] as string).length * 2)
    segment[0] = (' ' + segment[0]).slice(1)
  return result
}

/** Consumes borrowed native output before another call may overwrite its storage. */
function readResult<F, M extends Mode, A, K extends Autonymous>(
  operation: Opcode,
  projection: Projection<M, F, A, K>,
  pointer: number
): unknown {
  const id = projection.wasmRef,
    textMode = projection.mode === 'text',
    scalar = projection.mode === 'map' || projection.mode === 'value'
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
    while (
      !scalar &&
      content.length > 1 &&
      content[content.length - 1] === undefined
    )
      content.pop()
    if (state?.values) {
      state.values.length = content.length
      if (content.length <= 1) state.values = undefined
    }
    return [[]]
  }
  let result: unknown
  switch (kind) {
    case 2:
      if (projection.eventTarget)
        result = readGossip(projection, content, p0, n0, state)
      break
    case 4: {
      if (!projection.eventTarget) break
      const changes: unknown[] = []
      for (let at = p0 >>> 2, end = at + n0 * 5; at < end; at += 5) {
        if (scalar || projection.mode === 'tuple') {
          const value = heap[at + 2] ? content[heap[at + 2]] : undefined
          changes.push(
            projection.mode === 'map'
              ? heap[at + 2]
                ? [content.mapState!.positions[heap[at]], value]
                : [content.mapState!.positions[heap[at]]]
              : projection.mode === 'value'
                ? value
                : [
                    heap[at],
                    (value as readonly unknown[] | undefined)?.[heap[at + 3]],
                  ]
          )
          continue
        }
        if (heap[at + 4] === 0) {
          changes.push([heap[at], heap[at + 1]])
          continue
        }
        const span = at + 2,
          source = content[heap[span]]
        let items: unknown
        if (textMode) items = readText(content, span * 4, 1)
        else
          items =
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
      result = n1
        ? [changes, readGossip(projection, content, p1, n1, state)]
        : [changes]
      break
    }
    case 5: {
      if (scalar) {
        const values: unknown[] = []
        for (let at = p1 >>> 2, end = at + n1 * 3; at < end; at += 3)
          for (let i = 0; i < heap[at + 2]; ++i)
            values.push(heap[at] ? content[heap[at]] : undefined)
        if (projection.mode === 'map') {
          const keys: Autonymous[] = []
          for (
            let at = heap[header + 12] >>> 2, end = at + heap[header + 13];
            at < end;
            ++at
          )
            keys.push(content.mapState!.positions[heap[at]])
          return [readBytes(p0, n0), values, keys]
        }
        return [readBytes(p0, n0), values.length > 1 ? values : values[0]]
      }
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
      if (textMode) {
        return [
          metadata,
          readText(content, p1, n1, true),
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
        operation === Operation.Project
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
        footage?.slice(base, base + offset) ??
        (textMode ? '\0'.repeat(offset) : new Array<unknown>(offset))
      content[target] = footage
    }
    if (textMode) {
      const text = footage as string,
        part =
          (source as string | null | undefined)?.slice(start, start + count) ??
          ''
      content[target] =
        (text.length === offset
          ? text
          : text.slice(0, offset).padEnd(offset, '\0')) +
        part +
        (part.length < count ? '\0'.repeat(count - part.length) : '')
      continue
    }
    const values = footage as unknown[]
    if (values.length < offset) values.length = offset
    if (source && start === 0 && count === source.length && count <= 4096)
      values.push.apply(values, source as unknown[])
    else for (let i = 0; i < count; ++i) values.push(source?.[start + i])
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
    } else if (!textMode) {
      const footage = content[token] as unknown[] | null | undefined
      if (count === 1) {
        if (footage && start < footage.length) footage[start] = undefined
      } else footage?.fill(undefined, start, start + count)
    }
  }
  if (trim) {
    while (
      !scalar &&
      content.length > 1 &&
      content[content.length - 1] === undefined
    )
      content.pop()
  }
  if (state?.values) {
    state.values.length = content.length
    if (content.length <= 1) state.values = undefined
  }
  return result
}

/**
 *  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗  ██████╗ ██╗     ███████╗
 * ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔═══██╗██║     ██╔════╝
 * ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║   ██║██║     ███████╗
 * ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║   ██║██║     ╚════██║
 * ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║╚██████╔╝███████╗███████║
 *  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚══════╝
 */

/** Executes general ABI operations while leaving all Frame resolution to WASM. */
function keyIndex(table: Bindings, key: Autonymous): number {
  const map = table.mapState!
  key = key === 0 ? 0 : key
  let index = map.keys.get(key)
  if (index === undefined) {
    index = map.positions.length
    map.keys.set(key, index)
    map.positions.push(key)
  }
  return index
}
function collect<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
): LocalBatch {
  const table = bindings[projection.wasmRef]!
  if (table.batch?.handle) return table.batch
  const handle = module._runtime_batch_begin(projection.wasmRef, 0) >>> 0
  if (!handle || handle === 0xffffffff)
    throw new SequencerError('NATIVE_OPERATION_FAILED')
  const batch: LocalBatch = table.batch ?? {
    handle: 0,
    depth: 0,
    text: '',
    parts: [],
    values: [],
    annotations: [],
  }
  batch.handle = handle
  table.batch = batch
  if (projection.batchFor !== undefined)
    batch.timer = setTimeout(() => flush(projection), projection.batchFor)
  return batch
}
function flush<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
): void {
  const table = bindings[projection.wasmRef],
    batch = table?.batch
  if (!batch) return
  if (batch.timer !== undefined) clearTimeout(batch.timer)
  delete table.batch
  if (!batch.handle) return
  const pointer = module._runtime_batch_end(batch.handle, 1) >>> 2
  if (!pointer) throw new SequencerError('NATIVE_OPERATION_FAILED')
  const heap = module.HEAPU32,
    size = heap[pointer + 1] + heap[pointer + 3]
  if (!size || !projection.eventTarget) return
  const bytes = new Uint8Array(size)
  bytes.set(
    module.HEAPU8.subarray(heap[pointer], heap[pointer] + heap[pointer + 1])
  )
  bytes.set(
    module.HEAPU8.subarray(
      heap[pointer + 2],
      heap[pointer + 2] + heap[pointer + 3]
    ),
    heap[pointer + 1]
  )
  const scalar = projection.mode === 'map' || projection.mode === 'value'
  let footage: unknown = projection.mode === 'text' ? batch.text : batch.values
  if (!scalar && projection.mode !== 'text') {
    if (batch.parts.length === 1) footage = batch.parts[0]
    else
      for (const part of batch.parts)
        for (let i = 0; i < part.length; ++i) batch.values.push(part[i])
  }
  const entry = batch.annotations.length
    ? [bytes, footage, batch.annotations]
    : [bytes, footage]
  projection.dispatchEvent('gossip', [
    projection.id,
    entry,
  ] as unknown as Gossip<F, M, A, K>)
}
function changes<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  values: unknown[]
): void {
  if (values.length)
    projection.dispatchEvent(
      'change',
      (projection.mode === 'value'
        ? values[values.length - 1]
        : values) as Change<F, M, A, K>
    )
}
/** Authors local edits through the existing native algorithms. Parameters are already valid. */
function author<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  operation: Opcode,
  value: unknown,
  at: unknown,
  end: number | undefined,
  attachment: unknown
): void {
  const id = projection.wasmRef,
    table = bindings[id]!,
    mode = projection.mode
  const scalar = mode === 'map' || mode === 'value'
  const state =
    attachmentState(table) ??
    (attachment !== undefined
      ? initializeAttachments(projection, table)
      : undefined)
  let start = (at as number | undefined) ?? 0
  let key: Autonymous | undefined
  if (mode === 'map') {
    key = (at === 0 ? 0 : at) as Autonymous
    const known = table.mapState!.keys.get(key)
    if (operation === Operation.Remove && known === undefined) return
    start = known ?? keyIndex(table, key)
    end = start + 1
    if (operation !== Operation.Remove) operation = Operation.Replace
  } else if (mode === 'value') {
    start = 0
    end = 1
    operation = value === undefined ? Operation.Remove : Operation.Replace
  }
  const count =
    operation === Operation.Remove
      ? 0
      : scalar
        ? 1
        : (value as readonly unknown[] | string).length
  if (!scalar && operation === Operation.Insert && !count) return
  if (operation !== Operation.Insert && end === undefined)
    end = module._runtime_length(id) >>> 0
  if (operation !== Operation.Insert && start === end) {
    if (!count) return
    operation = Operation.Insert
  }
  if (scalar && operation === Operation.Remove) {
    const pointer = module._runtime_value(id, start) >>> 2
    if (!pointer || !module.HEAPU32[pointer]) return
  }
  if (state && count)
    attachment = selectAttachment(state, id, start, attachment)
  const flags =
    (state ? 64 : 0) |
    (state && !Object.is(state.values?.[state.last], attachment) ? 32 : 0)
  const batch =
    table.batch || projection.batchFor !== undefined
      ? collect(projection)
      : undefined
  let annotation = 0
  if (batch && (mode === 'map' || attachment !== undefined)) {
    batch.indices ??= new Map()
    annotation = indexPayload(
      batch.annotations,
      batch.indices,
      mode === 'map' ? key : attachment
    )
  }
  let token = table.length
  const numericCount = count + (mode === 'text' ? 0x80000000 : 0)
  let outgoing: unknown[] | undefined
  if (batch) {
    if (count) {
      table.push(value as Bindings[number])
      if (state) {
        bindAttachment(state, token, attachment)
        state.last = token
      }
      if (scalar) batch.values.push(value)
      else if (mode === 'text') batch.text += value as string
      else batch.parts.push(value as readonly unknown[])
    }
    const pointer =
      module._runtime_batch_edit(
        batch.handle,
        operation | flags,
        numericCount,
        token,
        start,
        end === undefined ? 0xffffffff : end - 1,
        table.length,
        annotation
      ) >>> 0
    if (!pointer) throw new SequencerError('NATIVE_OPERATION_FAILED')
    if (pointer !== 1) readResult(operation, projection, pointer)
  } else if (operation === Operation.Insert) {
    if (state && count) bindAttachment(state, token, attachment)
    const pointer =
      module._runtime_insert_binary(id, numericCount, token, start, flags) >>> 2
    const heap = module.HEAPU32,
      target = heap[pointer + 6]
    if (!target || target === 0xffffffff) table.push(value as Bindings[number])
    if (target === 0xffffffff)
      outgoing = readResult(Operation.Insert, projection, heap[pointer + 7]) as
        unknown[] | undefined
    else {
      if (projection.eventTarget) {
        const bytes = readBytes(heap[pointer], heap[pointer + 1])
        outgoing = [
          attachment === undefined || !state
            ? [bytes, value]
            : [bytes, value, attachment],
        ]
      }
      if (target) {
        let prefix = table[target] as unknown[] | string
        const extent = heap[pointer + 7]
        if (extent & 0x80000000) {
          const base = heap[pointer + 8]
          table[target] = prefix = prefix.slice(
            base,
            base + (extent & 0x7fffffff)
          )
        }
        if (mode === 'text')
          table[target] = (prefix as string) + (value as string)
        else
          for (let i = 0, offset = prefix.length; i < count; ++i)
            (prefix as unknown[])[offset + i] = (value as readonly unknown[])[i]
      }
      if (state) state.last = target || token
    }
    if (state?.values) state.values.length = table.length
  } else {
    if (count) {
      table.push(value as Bindings[number])
      if (state) {
        bindAttachment(state, token, attachment)
        state.last = token
      }
    }
    const pointer =
      operation === Operation.Remove
        ? module._runtime_dispatch(
            Operation.Remove | flags,
            id,
            start,
            end! - 1,
            table.length,
            0,
            0
          )
        : module._runtime_dispatch(
            Operation.Replace | flags,
            id,
            numericCount,
            token,
            start,
            end! - 1,
            0
          )
    outgoing = readResult(operation, projection, pointer) as
      unknown[] | undefined
  }
  if (projection.eventTarget) {
    if (scalar)
      changes(projection, [
        operation === Operation.Remove
          ? mode === 'map'
            ? [key]
            : undefined
          : mode === 'map'
            ? [key, value]
            : value,
      ])
    else if (mode === 'tuple') {
      const updates: unknown[] = []
      const limit = Math.max(
        operation === Operation.Insert ? start : end!,
        start + count
      )
      for (let i = start; i < limit; ++i)
        updates.push([i, frame(projection, i)])
      changes(projection, updates)
    } else
      changes(projection, [
        operation === Operation.Remove
          ? [start, end]
          : attachment === undefined || !state
            ? [start, operation === Operation.Insert ? start : end, value]
            : [
                start,
                operation === Operation.Insert ? start : end,
                value,
                attachment,
              ],
      ])
    if (outgoing?.length)
      projection.dispatchEvent('gossip', [projection.id, ...outgoing] as Gossip<
        F,
        M,
        A,
        K
      >)
  }
}

/** Binds opaque values to decoded native offsets, then consumes the preparation. */
function complete<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  snapshot: boolean
): [unknown[], unknown[]?] | undefined {
  const view = preparation,
    generation = module.HEAPU32[view],
    table = bindings[projection.wasmRef]!
  const scalar = projection.mode === 'map' || projection.mode === 'value'
  const source = incoming.footage as readonly unknown[] | string | undefined,
    annotation = incoming.attachments
  const state =
    attachmentState(table) ??
    (!scalar && projection.mode !== 'tuple' && annotation !== undefined
      ? initializeAttachments(projection, table)
      : undefined)
  const packed = incoming.packed,
    pooled = !!(module.HEAPU32[view + 3] & 1),
    singleText = !!(module.HEAPU32[view + 3] & 2)
  const previousKeys = table.mapState?.positions.length ?? 0
  if (projection.mode === 'map') {
    const heap = module.HEAPU32
    for (
      let at = heap[view + 1] >>> 2, end = at + heap[view + 2] * 9;
      at < end;
      at += 9
    ) {
      const key =
        snapshot || packed
          ? (annotation as readonly Autonymous[])[heap[at + 2]]
          : (annotation as Autonymous)
      heap[at + 2] = keyIndex(table, key)
    }
  }
  const pointer = module._runtime_continue(
    projection.wasmRef,
    generation,
    table.length,
    state ? 64 : 0
  )
  if (!module.HEAPU32[pointer >>> 2]) {
    if (table.mapState) {
      for (let i = previousKeys; i < table.mapState.positions.length; ++i)
        table.mapState.keys.delete(table.mapState.positions[i])
      table.mapState.positions.length = previousKeys
    }
    incoming.values.length = 0
    incoming.footage = incoming.attachments = undefined
    return undefined
  }
  const heap = module.HEAPU32
  if (state)
    state.input = pooled ? (annotation as readonly unknown[]) : undefined
  let offset = 0,
    positive = 0
  for (
    let at = heap[view + 1] >>> 2, end = at + heap[view + 2] * 9;
    at < end;
    at += 9
  ) {
    const diff = heap[at + 5] | 0
    if (diff <= 0) continue
    if (heap[at + 6]) {
      const token = heap[at + 6]
      table[token] = (
        scalar
          ? incoming.values[positive]
          : singleText
            ? ((source as string | undefined)?.slice(offset, offset + diff) ??
              null)
            : (source ?? null)
      ) as Bindings[number]
      if (state && !pooled) bindAttachment(state, token, annotation)
    }
    offset += diff
    ++positive
  }
  incoming.values.length = 0
  incoming.footage = incoming.attachments = undefined
  return readResult(
    snapshot ? Operation.Merge : Operation.Apply,
    projection,
    pointer
  ) as [unknown[], unknown[]?] | undefined
}

/** Returns a fully cleared handle to the free list exactly once. */
function release(id: number): void {
  if (!bindings[id]) return
  const batch = bindings[id]!.batch
  if (batch) {
    if (batch.timer !== undefined) clearTimeout(batch.timer)
    if (batch.handle) module._runtime_batch_end(batch.handle, 0)
  }
  module._runtime_dispatch(Operation.Destroy, id, 0, 0, 0, 0, 0)
  bindings[id] = undefined
  free.push(id)
}

/**
 *  █████╗ ██╗      ██████╗  ██████╗ ██████╗ ██╗████████╗██╗  ██╗███╗   ███╗███████╗
 * ██╔══██╗██║     ██╔════╝ ██╔═══██╗██╔══██╗██║╚══██╔══╝██║  ██║████╗ ████║██╔════╝
 * ███████║██║     ██║  ███╗██║   ██║██████╔╝██║   ██║   ███████║██╔████╔██║███████╗
 * ██╔══██║██║     ██║   ██║██║   ██║██╔══██╗██║   ██║   ██╔══██║██║╚██╔╝██║╚════██║
 * ██║  ██║███████╗╚██████╔╝╚██████╔╝██║  ██║██║   ██║   ██║  ██║██║ ╚═╝ ██║███████║
 * ╚═╝  ╚═╝╚══════╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝
 */

/** High-water handle; released handles are reused before allocating another. */
let nextProjection = 0
/** Per-Projection binding tables; token zero is reserved for absent content. */
const bindings: Array<Bindings | undefined> = []
/** Released handles available after native history and JavaScript bindings are cleared. */
const free: number[] = []
/** Best-effort collection fallback; explicit destroy supplies deterministic release. */
const finalizer = new FinalizationRegistry<number>(release)

/** Applies each incoming entry independently after native and application validation. */
export function apply<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  gossip: unknown
): void {
  const id = projection.wasmRef
  if (id < 0) throw new SequencerError('PROJECTION_DESTROYED')
  let violated = false
  const reject = () => {
    if (preparation) module._runtime_drop(module.HEAPU32[preparation])
    incoming.values.length = 0
    incoming.footage = incoming.attachments = undefined
    if (!violated) {
      violated = true
      projection.dispatchEvent('violation', gossip)
    }
  }
  let count: number
  try {
    if (!Array.isArray(gossip) || gossip[0] !== projection.id) {
      reject()
      return
    }
    count = gossip.length
  } catch {
    reject()
    return
  }
  for (let at = 1; at < count; ++at) {
    let entry: unknown
    try {
      entry = (gossip as unknown[])[at]
    } catch {
      reject()
      continue
    }
    if (
      !(Array.isArray(entry)
        ? isInsertion(entry, projection)
        : isAcknowledgement(entry))
    ) {
      reject()
      continue
    }
    if (projection.wasmRef !== id) return
    const result = complete(projection, false)
    if (!result && projection.eventTarget) {
      reject()
      continue
    }
    if (result) {
      changes(projection, result[0])
      if (result[1]?.length)
        projection.dispatchEvent('gossip', [
          projection.id,
          ...result[1],
        ] as Gossip<F, M, A, K>)
    }
  }
}
/** Returns half-open ranges using the same native spans as Footage reads. */
export function attachments<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  start = 0,
  end?: number
): unknown[] {
  const table = bindings[projection.wasmRef]!
  if (projection.mode === 'map') {
    const pointer = module._runtime_entries(projection.wasmRef) >>> 2,
      heap = module.HEAPU32,
      result: Autonymous[] = []
    for (
      let at = heap[pointer] >>> 2, end = at + heap[pointer + 1] * 3;
      at < end;
      at += 3
    )
      result.push(table.mapState!.positions[heap[at + 1]])
    return result
  }
  const result: unknown[] = [],
    state = attachmentState(table)
  if (!state || end === start) return result
  const pointer =
    module._runtime_values(
      projection.wasmRef,
      start,
      end === undefined ? 0xffffffff : end - 1
    ) >>> 2
  if (!pointer) throw new SequencerError('NATIVE_OPERATION_FAILED')
  const heap = module.HEAPU32
  let position = start
  for (
    let at = heap[pointer] >>> 2, end = at + heap[pointer + 1] * 3;
    at < end;
    at += 3
  ) {
    const value = state.values?.[heap[at]],
      count = heap[at + 2],
      last = result.length - 3
    if (value !== undefined) {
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
/** Allocates matching native history and JavaScript bindings. Trusted Footage is not revalidated. */
export function project<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  authorID: ShortIdentifier,
  snapshot?: unknown,
  attachments?: Exclude<
    Configuration<Mode, F, A, K>,
    { mode: 'tuple' | 'value' }
  >['attachments']
): number {
  if (nextProjection === 0)
    module._runtime_seed(crypto.getRandomValues(new Uint32Array(1))[0])
  const id = free.pop() ?? nextProjection++,
    mode = domains[projection.mode]
  projection.wasmRef = id
  const table = (bindings[id] = [undefined] as Bindings)
  if (mode === 3) table.mapState = { keys: new Map(), positions: [] }
  try {
    const sequence = snapshot as readonly unknown[] | undefined,
      inheritance =
        attachments && 'inheritance' in attachments
          ? attachments.inheritance
          : undefined
    if (mode < 2 && (attachments || attachmentSnapshot(snapshot))) {
      initializeAttachments(projection, table, inheritance)
    }
    if (mode === 3 && sequence)
      for (const key of sequence[3] as readonly Autonymous[])
        keyIndex(table, key)
    const capacity = mode === 4 ? 1 : (projection.maxLength ?? 0xffffffff)
    if (sequence === undefined)
      module._runtime_project(id, authorID, mode, capacity)
    else {
      const state = attachmentState(table),
        cues = sequence[1] as Uint8Array,
        attached = state ? 1 : 0
      const count = attached + 3 + Math.ceil(cues.length / 4)
      const pointer = module._runtime_reserve(count),
        base = (pointer >>> 2) + attached,
        heap = module.HEAPU32
      if (state) {
        state.input = sequence[3] as readonly unknown[] | undefined
        heap[pointer >>> 2] = state.input?.length ?? 0
      }
      heap[base] = mode
      heap[base + 1] = capacity
      heap[base + 2] = cues.length
      module.HEAPU8.set(cues, (base + 3) * 4)
      const result = module._runtime_dispatch(
        Operation.Project | (state ? 64 : 0),
        id,
        authorID,
        1,
        11 | (mode === 1 ? 4 : 0),
        pointer,
        count
      )
      const roots = module.HEAPU32[(result >>> 2) + 11],
        total = roots & 0x7fffffff
      if (
        state &&
        inheritance === undefined &&
        module.HEAPU32[(result >>> 2) + 14] & 2
      )
        state.inherited = !!(module.HEAPU32[(result >>> 2) + 14] & 1)
      if (mode >= 3) {
        const pool = sequence[2]
        for (let i = 0; i < total; ++i)
          table.push(
            (mode === 3 || total > 1
              ? (pool as readonly unknown[])?.[i]
              : pool) as Bindings[number]
          )
      } else {
        table.length = (roots & 0x80000000 ? 1 : total) + 1
        table.fill(sequence[2] as Bindings[number], 1)
      }
      readResult(Operation.Project, projection, result)
    }
    finalizer.register(projection, id, projection)
    return id
  } catch (error) {
    release(id)
    attachmentOwners?.delete(projection)
    projection.wasmRef = -1
    throw error
  }
}
/** Releases a live handle and cancels its owner's collection callback. */
export function destroy<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
): void {
  flush(projection)
  finalizer.unregister(projection)
  const state = attachmentOwners?.get(projection)
  if (state) {
    state.values = undefined
    state.input = undefined
    attachmentOwners!.delete(projection)
  }
  release(projection.wasmRef)
  projection.wasmRef = -1
}
/** Reads visible Footage, optionally paired with its keys or attachment segments. */
export function footage<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  start = 0,
  end?: number,
  withAttachments = false
): unknown {
  const table = bindings[projection.wasmRef]!
  if (projection.mode === 'value') return frame(projection, 0)
  if (projection.mode === 'map') {
    const pointer = module._runtime_entries(projection.wasmRef) >>> 2,
      heap = module.HEAPU32,
      result: unknown[] = []
    for (
      let at = heap[pointer] >>> 2, end = at + heap[pointer + 1] * 3;
      at < end;
      at += 3
    )
      result.push(
        withAttachments
          ? [table.mapState!.positions[heap[at + 1]], table[heap[at]]]
          : table[heap[at]]
      )
    return result
  }
  const text = projection.mode === 'text'
  if (end === start) return withAttachments ? [] : text ? '' : []
  const pointer =
    module._runtime_values(
      projection.wasmRef,
      start,
      end === undefined ? 0xffffffff : end - 1
    ) >>> 2
  if (!pointer) throw new SequencerError('NATIVE_OPERATION_FAILED')
  const heap = module.HEAPU32,
    spans = heap[pointer],
    count = heap[pointer + 1]
  if (!count) return withAttachments ? [] : text ? '' : []
  return withAttachments
    ? readAttachedValues(table, spans, count, text)
    : text
      ? readText(table, spans, count)
      : readValues(table, spans, count)
}
/** Resolves one visible Frame natively, then reads its JavaScript binding slot. */
export function frame<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  at: Autonymous = 0,
  withAttachment = false
): unknown {
  at = at === 0 ? 0 : at
  const table = bindings[projection.wasmRef]!,
    mode = projection.mode
  const index = mode === 'map' ? table.mapState!.keys.get(at) : (at as number)
  if (index === undefined) return withAttachment ? [at, undefined] : undefined
  const pointer = module._runtime_value(projection.wasmRef, index) >>> 2
  const heap = module.HEAPU32,
    token = pointer ? heap[pointer] : 0
  let value = !token
    ? undefined
    : mode === 'map' || mode === 'value'
      ? table[token]
      : table[token]?.[heap[pointer + 1]]
  if (value === undefined && pointer && mode === 'text') value = '\0'
  if (!withAttachment) return value
  if (mode === 'map') return [at, value]
  const attachment = attachmentState(table)?.values?.[token]
  return attachment === undefined ? [value] : [value, attachment]
}
/** Authors synchronous edits as one packed Gossip. Completed edits survive callback failure. */
export function group<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  edit: (editor: Editor<F, M, A, K>) => void
): void {
  const table = bindings[projection.wasmRef]!
  const batch = (table.batch ??= {
    handle: 0,
    depth: 0,
    text: '',
    parts: [],
    values: [],
    annotations: [],
  })
  ++batch.depth
  try {
    edit(projection)
  } finally {
    if (
      --batch.depth === 0 &&
      (projection.batchFor === undefined || !batch.handle)
    )
      flush(projection)
  }
}
/** Authors trusted local Frames through the dedicated six-word result path. */
export function insert<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  value: Footage<F, M>,
  at: Autonymous,
  attachment?: A
): void {
  author(projection, Operation.Insert, value, at, undefined, attachment)
}
/** Reads the maintained length without structural traversal. */
export function length<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
): number {
  return projection.mode === 'value'
    ? frame(projection, 0) === undefined
      ? 0
      : 1
    : module._runtime_length(projection.wasmRef) >>> 0
}
/** Merges a whole validated snapshot, without copying its Cues a second time. */
export function merge<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  snapshot: unknown
): void {
  const id = projection.wasmRef
  if (id < 0) throw new SequencerError('PROJECTION_DESTROYED')
  if (!isSequence(snapshot, projection)) {
    if (preparation) module._runtime_drop(module.HEAPU32[preparation])
    incoming.values.length = 0
    incoming.footage = incoming.attachments = undefined
    projection.dispatchEvent('violation', snapshot)
    return
  }
  if (projection.wasmRef !== id) return
  const result = complete(projection, true)
  if (!result) {
    if (projection.eventTarget) projection.dispatchEvent('violation', snapshot)
    return
  }
  changes(projection, result[0])
  if (result[1]?.length)
    projection.dispatchEvent('gossip', [projection.id, ...result[1]] as Gossip<
      F,
      M,
      A,
      K
    >)
}
/** Authors masks over a half-open range, a dictionary key or the scalar value. */
export function remove<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  start?: Autonymous,
  end?: number
): void {
  if (projection.mode === 'map' && start === undefined) {
    const keys = attachments(projection) as Autonymous[]
    group(projection, () => {
      for (const key of keys)
        author(
          projection,
          Operation.Remove,
          undefined,
          key,
          undefined,
          undefined
        )
    })
  } else author(projection, Operation.Remove, undefined, start, end, undefined)
}
/** Replaces observed content through the same removal and insertion rules. */
export function replace<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  value: Footage<F, M>,
  start?: Autonymous,
  end?: number,
  attachment?: A
): void {
  author(projection, Operation.Replace, value, start, end, attachment)
}
/** Retires an Author from future compaction requirements. */
export function retire<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>,
  authorID: ShortIdentifier
): void {
  readResult(
    Operation.Retire,
    projection,
    module._runtime_dispatch(
      Operation.Retire,
      projection.wasmRef,
      authorID,
      0,
      0,
      0,
      0
    )
  )
}
/** Exports native spans with Footage in the Projection's mode. */
export function sequence<F, M extends Mode, A, K extends Autonymous>(
  projection: Projection<M, F, A, K>
): Sequence<F, M, A, K> {
  const id = projection.wasmRef
  const result = [
    projection.id,
    ...(readResult(
      Operation.Sequence,
      projection,
      module._runtime_dispatch(
        Operation.Sequence | (attachmentState(bindings[id]!)?.values ? 64 : 0),
        id,
        0,
        0,
        0,
        0,
        0
      )
    ) as unknown[]),
  ] as unknown as Sequence<F, M, A, K>
  projection.dispatchEvent('sequence', result)
  return result
}

/**
 * ██████╗ ██╗ █████╗  ██████╗ ███╗   ██╗ ██████╗ ███████╗████████╗██╗ ██████╗███████╗
 * ██╔══██╗██║██╔══██╗██╔════╝ ████╗  ██║██╔═══██╗██╔════╝╚══██╔══╝██║██╔════╝██╔════╝
 * ██║  ██║██║███████║██║  ███╗██╔██╗ ██║██║   ██║███████╗   ██║   ██║██║     ███████╗
 * ██║  ██║██║██╔══██║██║   ██║██║╚██╗██║██║   ██║╚════██║   ██║   ██║██║     ╚════██║
 * ██████╔╝██║██║  ██║╚██████╔╝██║ ╚████║╚██████╔╝███████║   ██║   ██║╚██████╗███████║
 * ╚═════╝ ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝ ╚═════╝ ╚══════╝   ╚═╝   ╚═╝ ╚═════╝╚══════╝
 */

/** Counts retained causal Insertions across live Projections. */
export function getCausalEntryAmount(): number {
  return module._runtime_causal_entries() >>> 0
}

/** Estimates retained array slots, optionally including text code units. */
export function getMemoryEstimate(includeText = true): {
  bytes: number
  wasmBytes: number
  javascriptBytes: number
} {
  const arrays = new Set<ReadonlyArray<unknown>>([bindings, free]),
    strings = new Set<string>()
  let javascriptBytes = 0
  for (let id = 0; id < bindings.length; ++id) {
    const table = bindings[id]
    if (!table) continue
    arrays.add(table)
    const state = attachmentState(table)
    if (state?.values) arrays.add(state.values)
    if (table.mapState) {
      arrays.add(table.mapState.positions)
      javascriptBytes += table.mapState.keys.size * 16
    }
    if (table.batch) {
      const batch = table.batch
      arrays.add(batch.parts)
      arrays.add(batch.values)
      arrays.add(batch.annotations)
      javascriptBytes += (batch.indices?.size ?? 0) * 16
      if (includeText && batch.text) strings.add(batch.text)
    }
    if (module._runtime_mode(id) >= 3) continue
    for (const footage of table) {
      if (typeof footage === 'string') {
        if (includeText) strings.add(footage)
      } else if (Array.isArray(footage)) arrays.add(footage)
    }
  }
  for (const array of arrays) javascriptBytes += array.length * 8
  for (const text of strings) javascriptBytes += text.length * 2
  const wasmBytes = module._runtime_allocated()
  return { bytes: wasmBytes + javascriptBytes, wasmBytes, javascriptBytes }
}
