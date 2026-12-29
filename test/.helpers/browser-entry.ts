import { Projection, type Mode } from '../../src/typescript/class.js'
export { Projection }
export { encode, decode } from '@msgpack/msgpack'

/** State owned by one real browser peer. */
export type TestPeer = {
  state: Projection<Mode, string>
  outgoing: unknown[]
  received: number
  violations: unknown[]
  sent: number
  authoring: boolean
  channel?: BroadcastChannel
  socket?: WebSocket
}
/** Creates a shared document before independent browser peers fork it. */
export function seed(mode: Mode, empty = false) {
  const projection = new Projection<Mode, string>({
    mode,
    authorID: 1,
    ...(mode === 'tuple' ? { maxLength: 12 } : {}),
  })
  try {
    if (!empty) {
      if (mode === 'map')
        for (let at = 0; at < 12; ++at)
          projection.insert({ value: `base:${at}`, at })
      else
        projection.insert({
          value:
            mode === 'text'
              ? 'abcdefghijkl'
              : mode === 'value'
                ? 'base'
                : Array.from({ length: 12 }, (_, at) => `base:${at}`),
          at: mode === 'value' ? undefined : 0,
        })
    }
    return projection.sequence()
  } finally {
    projection.destroy()
  }
}
/** Registers every editing Author before any delayed removal can compact. */
export function project(
  mode: Mode,
  authorID: number,
  trustedSequence: unknown
): TestPeer {
  const state = new Projection<Mode, string>({
      mode,
      authorID,
      trustedSequence,
      ...(mode === 'tuple' ? { maxLength: 12 } : {}),
    }),
    peer: TestPeer = {
      state,
      outgoing: [],
      received: 0,
      violations: [],
      sent: 0,
      authoring: false,
    }
  state.apply([
    state.id,
    Uint8Array.of(100),
    Uint8Array.of(101),
    Uint8Array.of(102),
  ])
  state.addEventListener('gossip', (event) => {
    if (peer.authoring) peer.outgoing.push(event.detail)
  })
  state.addEventListener('violation', (event) =>
    peer.violations.push(event.detail)
  )
  return peer
}
/** Mixes valid inserts, replacements and removals on three independently scheduled editors. */
export function edit(peer: TestPeer, editor: number, ordinal: number) {
  const p = peer.state,
    mode = p.mode,
    value = `${editor}:${ordinal}`
  peer.authoring = true
  try {
    if (mode === 'value') p.replace({ value })
    else if (mode === 'map') {
      if (editor === 2) p.remove({ start: ordinal })
      else p.replace({ value, start: editor === 0 ? 100 + ordinal : ordinal })
    } else if (mode === 'tuple') {
      if (editor === 2) p.remove({ start: ordinal, end: ordinal + 1 })
      else p.replace({ value: [value], start: ordinal, end: ordinal + 1 })
    } else {
      const input = mode === 'text' ? value : [value],
        at = ordinal % p.length
      if (editor === 0) p.insert({ value: input, at: p.length })
      else if (editor === 1) p.replace({ value: input, start: at, end: at + 1 })
      else p.remove({ start: at, end: at + 1 })
    }
  } finally {
    peer.authoring = false
  }
}
/** Dictionary order is unspecified; compare entries by numeric key. */
export function view(peer: TestPeer): unknown {
  return peer.state.mode === 'map'
    ? (peer.state.footage({ withAttachments: true }) as [number, unknown][])
        .slice()
        .sort((a, b) => a[0] - b[0])
    : peer.state.footage()
}
