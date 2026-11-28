import module from '../wasm/index.js'
import { SequencerError, unknownError } from '../errors/class.js'
import type { AttachmentOptions } from '../types/type.js'

type Method = (...args: any[]) => any
type Methods = Record<string, Method>
type Packet = readonly [ReadonlyArray<number> | Uint8Array, readonly unknown[]]
type Allocation = { handle: number; bytes: number }
type NativeResult<O extends number> = O extends 6
  ? Packet
  : O extends 5 | 9
    ? [number, number, unknown][]
    : O extends 4
      ? [number, number]
      : O extends 7
        ? boolean
        : number
function hasAttachment(
  entry: unknown
): entry is [number[] | Uint8Array, unknown, unknown] {
  return (
    Array.isArray(entry) &&
    entry.length === 3 &&
    (Array.isArray(entry[0]) || entry[0] instanceof Uint8Array)
  )
}
type State = {
  id: number
  inherited: boolean
  base: Methods
  slots: unknown[]
  free: number[]
  depth: number
  allocation: Allocation | undefined
}
// Ordinary Projections allocate neither table. Owner lookups are weak.
let states: WeakMap<object, State> | undefined
let prototypes: WeakMap<object, object> | undefined
let allocatedBytes = 0
let finalizer: FinalizationRegistry<Allocation> | undefined
const released = Symbol()
const empty: never[] = []
let activeOwner: object | undefined

function dispose(allocation: Allocation): void {
  module._runtime_attachment(allocation.handle, 1, 0, 0, 0)
  allocatedBytes -= allocation.bytes
}

function account(s: State): void {
  if (!s.allocation) return
  const bytes = (s.slots.length + s.free.length) * 8
  allocatedBytes += bytes - s.allocation.bytes
  s.allocation.bytes = bytes
}

/** Consumes borrowed output before any subsequent native operation. */
function initialize(s: State, owner: object): Allocation {
  if (s.id < 0)
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const result = module._runtime_attachment(s.id, 0, +s.inherited, 0, 0)
  if (!result)
    throw new SequencerError(
      'NATIVE_OPERATION_FAILED',
      'Attachment initialization failed.'
    )
  s.slots = [undefined]
  s.free = []
  s.allocation = { handle: module.HEAPU32[(result >>> 2) + 9], bytes: 0 }
  finalizer!.register(owner, s.allocation, owner)
  return s.allocation
}

function native<O extends number>(
  s: State,
  operation: O,
  a = 0,
  b = 0,
  c = 0
): NativeResult<O> {
  if (
    s.id < 0 &&
    (!s.allocation || (operation !== 6 && operation !== 10 && operation !== 11))
  )
    throw new SequencerError(
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.'
    )
  const allocation = s.allocation ?? initialize(s, activeOwner!)
  const pointer = module._runtime_attachment(
    allocation.handle,
    operation,
    a,
    b,
    c
  )
  if (!pointer)
    throw new SequencerError(
      'NATIVE_OPERATION_FAILED',
      'Attachment operation failed in the native runtime.'
    )
  const heap = module.HEAPU32,
    at = pointer >>> 2
  const packet: Packet | undefined =
    operation === 6
      ? [
          b
            ? module.HEAPU8.slice(heap[at + 1], heap[at + 1] + heap[at + 2])
            : Array.from(
                heap.subarray(
                  heap[at + 1] >>> 2,
                  (heap[at + 1] >>> 2) + heap[at + 2]
                )
              ),
          Array.from(
            heap.subarray(
              heap[at + 3] >>> 2,
              (heap[at + 3] >>> 2) + heap[at + 4]
            ),
            (token) => s.slots[token]
          ),
        ]
      : undefined
  const ranges: [number, number, unknown][] | undefined =
    operation === 5 || operation === 9 ? [] : undefined
  for (let i = heap[at + 5] >>> 2, end = i + heap[at + 6] * 3; i < end; i += 3)
    ranges!.push([heap[i], heap[i + 1], s.slots[heap[i + 2]]])
  for (let i = heap[at + 7] >>> 2, end = i + heap[at + 8]; i < end; ++i) {
    const token = heap[i]
    s.slots[token] = released
    s.free.push(token)
  }
  while (s.slots.length > 1 && s.slots[s.slots.length - 1] === released)
    s.slots.pop()
  while (s.free.length && s.free[s.free.length - 1] >= s.slots.length)
    s.free.pop()
  return (
    operation === 6
      ? packet!
      : operation === 5 || operation === 9
        ? ranges!
        : operation === 4
          ? [heap[at + 9], heap[at + 10]]
          : operation === 7
            ? !!heap[at]
            : heap[at + (operation === 3 ? 10 : 9)]
  ) as NativeResult<O>
}

function token(s: State, value: unknown, explicit = false): number {
  if (value === undefined && !explicit) return 0
  if (!s.allocation) initialize(s, activeOwner!)
  let index = s.free.pop()
  while (index !== undefined && index >= s.slots.length) index = s.free.pop()
  if (index === undefined) return s.slots.push(value) - 1
  s.slots[index] = value
  return index
}

function decorate(
  s: State,
  gossip: any[],
  first: number,
  binary: boolean,
  count?: number
): any[] {
  if ((count ?? native(s, 10)) === first) return gossip
  const packet = native(s, 6, first, +binary)
  if (gossip.length) {
    const last = gossip.length - 1
    gossip[last] = [gossip[last][0], gossip[last][1], packet]
  } else gossip.push([binary ? new Uint8Array(0) : [], undefined, packet])
  return gossip
}

function mutate(
  s: State,
  operation: number,
  at: number,
  count: number,
  attachment: unknown,
  run: () => any,
  binary?: boolean
): any {
  if (s.slots.length <= 1 && attachment === undefined) return run()
  const first = native(
    s,
    2,
    operation | (binary === undefined ? 0 : 128),
    at,
    token(s, attachment)
  )
  let result,
    produced = 0
  try {
    result = run()
  } finally {
    produced = native(s, 3, operation, count)
  }
  return binary === undefined
    ? result
    : decorate(s, result, first, binary, produced)
}

/** Validates external lanes before forwarding any attachment values to native storage. */
function validate(
  s: State,
  packet: unknown,
  trusted = false
): packet is Packet {
  if (
    !Array.isArray(packet) ||
    packet.length !== 2 ||
    !Array.isArray(packet[1])
  )
    return false
  const words = packet[0]
  if (
    !(words instanceof Uint8Array) &&
    (!Array.isArray(words) ||
      (!trusted && !words.every((w) => typeof w === 'number' && w === w >>> 0)))
  )
    return false
  const binary = words instanceof Uint8Array
  const pointer = module._runtime_reserve(
    binary ? Math.ceil(words.length / 4) : words.length
  )
  if (binary) module.HEAPU8.set(words, pointer)
  else module.HEAPU32.set(words, pointer >>> 2)
  return native(s, 7, +binary, words.length, packet[1].length)
}

function ingest(s: State, packet: Packet, restoreInheritance?: boolean): void {
  const count = packet[1].length,
    pointer = module._runtime_reserve(count) >>> 2,
    heap = module.HEAPU32
  for (let i = 0; i < count; ++i)
    heap[pointer + i] = token(s, packet[1][i], true)
  native(
    s,
    8,
    count,
    +(restoreInheritance === true),
    +(restoreInheritance !== undefined)
  )
}

const methods: Methods = {
  insert(
    s: State,
    owner: object,
    values: any[],
    at: number,
    binary = false,
    attachment?: unknown
  ) {
    return mutate(
      s,
      2,
      at,
      values.length,
      attachment,
      () => s.base.insert.call(owner, values, at, binary),
      binary
    )
  },
  remove(
    s: State,
    owner: object,
    start?: number,
    end?: number,
    binary = false
  ) {
    return mutate(s, 5, start ?? 0, 0, undefined, () =>
      s.base.remove.call(owner, start, end, binary)
    )
  },
  replace(
    s: State,
    owner: object,
    values: any[],
    start?: number,
    end?: number,
    binary = false,
    attachment?: unknown
  ) {
    return mutate(
      s,
      6,
      start ?? 0,
      values.length,
      attachment,
      () => s.base.replace.call(owner, values, start, end, binary),
      binary
    )
  },
  attach(
    s: State,
    _owner: object,
    start: number,
    end: number,
    attachment: unknown,
    binary = false
  ) {
    const [first, count] = native(s, 4, start, end, token(s, attachment, true))
    return decorate(s, [], first, binary, count)
  },
  attachments(s: State, owner: object, start = 0, end = 0xffffffff) {
    if (s.slots.length <= 1) return s.base.attachments.call(owner, start, end)
    return native(s, 5, start, end)
  },
  batch(s: State, owner: object, edit: (editor: any) => void) {
    const first = s.slots.length > 1 ? native(s, 10) : 0
    let active = true,
      state: State | undefined = s,
      callback: typeof edit | undefined = edit
    try {
      const result = s.base.batch.call(owner, (editor: any) => {
        const check = () => {
          if (!active)
            throw new SequencerError('BATCH_CLOSED', 'Batch has finished.')
        }
        callback!({
          insert: (values: any[], at: number, attachment?: unknown) => {
            check()
            mutate(state!, 2, at, values.length, attachment, () =>
              editor.insert(values, at)
            )
          },
          remove: (start?: number, end?: number) => {
            check()
            mutate(state!, 5, start ?? 0, 0, undefined, () =>
              editor.remove(start, end)
            )
          },
          replace: (
            values: any[],
            start?: number,
            end?: number,
            attachment?: unknown
          ) => {
            check()
            mutate(state!, 6, start ?? 0, values.length, attachment, () =>
              editor.replace(values, start, end)
            )
          },
          attach: (start: number, end: number, attachment: unknown) => {
            check()
            native(state!, 4, start, end, token(state!, attachment, true))
          },
        })
      })
      return s.slots.length > 1 ? decorate(s, result, first, true) : result
    } finally {
      active = false
      state = undefined
      callback = undefined
      if (s.slots.length > 1) native(s, 11, first)
    }
  },
  sequence(s: State, owner: object, string?: boolean, binary = false) {
    const first = native(s, 10)
    native(s, 12)
    try {
      const result = s.base.sequence.call(owner, string, binary)
      result.push(native(s, 6, first, +binary, 1))
      return result
    } finally {
      native(s, 11, first, 1)
    }
  },
  apply(
    s: State,
    owner: object,
    gossip: unknown,
    string?: boolean,
    binary = false
  ) {
    if (
      !Array.isArray(gossip) ||
      !gossip.length ||
      (s.slots.length <= 1 && !gossip.some(hasAttachment))
    )
      return s.base.apply.call(owner, gossip, string, binary)
    native(s, 14)
    const changes: any[] = [],
      acknowledgements: any[] = []
    let entries: any[] = []
    const flush = () => {
      if (!entries.length) return true
      const result = mutate(s, 5, 0, 0, undefined, () =>
        s.base.apply.call(owner, entries, string, binary)
      )
      entries = []
      if (!result) return false
      changes.push(...result[0])
      if (result[1]) acknowledgements.push(...result[1])
      return true
    }
    for (const entry of gossip) {
      const attached = hasAttachment(entry)
      if (attached && !validate(s, entry[2])) {
        flush()
        return undefined
      }
      const plain = attached ? [entry[0], entry[1]] : entry
      if (attached && entry[0].length === 0) {
        if (entry[1] != null) {
          flush()
          return undefined
        }
      } else entries.push(plain)
      if (attached) {
        if (!flush()) return undefined
        ingest(s, entry[2] as Packet)
      }
    }
    if (!flush()) return undefined
    const ranges = native(s, 9)
    return ranges.length
      ? [
          changes,
          acknowledgements.length ? acknowledgements : undefined,
          ranges,
        ]
      : acknowledgements.length
        ? [changes, acknowledgements]
        : [changes]
  },
  merge(
    s: State,
    owner: object,
    sequence: unknown,
    string?: boolean,
    binary = false
  ) {
    const attached = Array.isArray(sequence) && sequence.length === 3
    if (s.slots.length <= 1 && !attached)
      return s.base.merge.call(owner, sequence, string, binary)
    if (attached && !validate(s, sequence[2])) return undefined
    native(s, 14)
    const result = mutate(s, 5, 0, 0, undefined, () =>
      s.base.merge.call(
        owner,
        attached ? sequence.slice(0, 2) : sequence,
        string,
        binary
      )
    )
    if (!result) return undefined
    if (attached) ingest(s, sequence[2])
    const ranges = native(s, 9)
    if (ranges.length) {
      result.length = 3
      result[2] = ranges
    }
    return result
  },
  destroy(s: State, owner: object) {
    s.base.destroy.call(owner)
    finalizer!.unregister(owner)
    s.id = -1
  },
}

/** Installs the optional path without adding fields or mutator branches to ordinary instances. */
export function enableAttachments(
  owner: object,
  id: number,
  options: AttachmentOptions,
  snapshot?: unknown
): void {
  const base = Object.getPrototypeOf(owner) as Methods
  states ??= new WeakMap()
  prototypes ??= new WeakMap()
  finalizer ??= new FinalizationRegistry(dispose)
  const state: State = {
    id,
    allocation: undefined,
    inherited: !!options.inherited,
    base,
    slots: empty,
    free: empty,
    depth: 0,
  }
  states.set(owner, state)
  let prototype = prototypes.get(base)
  if (!prototype) {
    prototype = Object.create(base)
    for (const name in methods)
      Object.defineProperty(prototype, name, {
        value: function (this: object, ...args: any[]) {
          const state = states!.get(this)!
          const previous = activeOwner
          activeOwner = this
          ++state.depth
          try {
            try {
              return methods[name](state, this, ...args)
            } finally {
              activeOwner = previous
              account(state)
              // Batch output can outlive explicit destruction inside its callback.
              if (!--state.depth && state.id < 0 && state.allocation) {
                dispose(state.allocation)
                state.allocation = undefined
                state.slots = state.free = empty
              }
            }
          } catch (cause) {
            throw unknownError(cause, name)
          }
        },
        configurable: true,
        writable: true,
      })
    prototypes.set(base, prototype!)
  }
  Object.setPrototypeOf(owner, prototype!)
  try {
    if (snapshot !== undefined) {
      initialize(state, owner)
      if (!validate(state, snapshot, true))
        throw new SequencerError(
          'INVALID_ATTACHMENTS',
          'Invalid snapshot attachments.'
        )
      ingest(state, snapshot, options.inherited === undefined)
    }
  } catch (cause) {
    finalizer.unregister(owner)
    if (state.allocation) dispose(state.allocation)
    throw cause
  }
  account(state)
}

/** Retained binding slots; application-owned attachment payloads are excluded. */
export function attachmentMemory(): number {
  return allocatedBytes
}
