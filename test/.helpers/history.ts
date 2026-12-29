import {
  Projection,
  type Gossip,
  type Sequence,
} from '../../src/typescript/class.js'

/** Resolves an edit against the author's independent list model. */
export type Intent = {
  id: number
  author: number
  kind: number
  boundary: number
  selector: number
  width: number
  frames: number
  read: number
}

/** Recorded edit and delivery choices; native Session identifiers remain fresh. */
export type History = {
  name: string
  seed: number
  nativeSeed: number
  mode: 'live' | 'apply' | 'merge'
  peers: number
  order?: 'shuffle' | 'reverse'
  compact: boolean
  hydrate?: boolean
  intents: Intent[]
}

type List = Projection<'list', string>
type Values = (string | undefined)[]
type Observation = { context: string; actual: unknown; expected: unknown }

/** Runs recorded edits through public events and returns independently expected observations. */
export function runHistory(config: History) {
  const owned: List[] = [],
    observations: Observation[] = [],
    violations: unknown[] = [],
    outgoing = new Map<List, Gossip<string, 'list'>[]>(),
    views = new Map<List, Values>(),
    packets: { id: number; delta: Gossip<string, 'list'> }[] = []
  let context = 'initial state'
  const initial = Array.from(
    { length: [0, 1, 4, 16][config.seed % 4] },
    (_, i) => `base:${i}`
  )

  function project(
    authorID: number,
    trustedSequence?: Sequence<string, 'list'>
  ) {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID,
      trustedSequence,
    })
    owned.push(projection)
    outgoing.set(projection, [])
    views.set(projection, projection.footage())
    projection.addEventListener('gossip', (event) =>
      outgoing.get(projection)!.push(event.detail)
    )
    projection.addEventListener('violation', (event) =>
      violations.push(event.detail)
    )
    projection.addEventListener('change', (event) => {
      const view = views.get(projection)!
      for (const [start, end, footage] of event.detail) {
        observations.push({
          context: `${context}: splice bounds`,
          actual: start >= 0 && end >= start && end <= view.length,
          expected: true,
        })
        view.splice(start, end - start, ...(footage ?? []))
      }
      observations.push({
        context: `${context}: consumer changes`,
        actual: view.slice(),
        expected: projection.footage(),
      })
    })
    return projection
  }
  function inspect(projection: List, expected = projection.footage()) {
    const actual = projection.footage()
    observations.push({
      context: `${context}: Footage`,
      actual,
      expected: expected.slice(),
    })
    observations.push({
      context: `${context}: length`,
      actual: projection.length,
      expected: expected.length,
    })
    const indexed: Values = []
    for (let at = actual.length - 1; at >= 0; --at)
      indexed[at] = projection.frame({ at })
    observations.push({
      context: `${context}: indexed reads`,
      actual: indexed,
      expected: actual,
    })
    const start = Math.floor(actual.length / 3),
      end = Math.min(actual.length, start + 4)
    observations.push({
      context: `${context}: bounded reads`,
      actual: projection.footage({ inclusiveStart: start, exclusiveEnd: end }),
      expected: actual.slice(start, end),
    })
    return actual
  }
  function roundtrip(projection: List) {
    const before = projection.footage(),
      snapshot = structuredClone(projection.sequence())
    inspect(projection, before)
    inspect(project(700, snapshot), before)
  }
  function order<T extends { id: number }>(entries: T[], receiver: number) {
    if (config.order === 'reverse') return entries.slice().reverse()
    if (config.order !== 'shuffle') return entries.slice()
    const key = (id: number) => {
      let n =
        (config.seed ^
          Math.imul(id + 1, 0x9e3779b1) ^
          Math.imul(receiver + 1, 0x85ebca6b)) >>>
        0
      n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
      return (n ^ (n >>> 15)) >>> 0
    }
    return entries.slice().sort((a, b) => key(a.id) - key(b.id))
  }

  try {
    const origin = project(1)
    if (initial.length) origin.insert({ value: initial.slice(), at: 0 })
    const seed = structuredClone(origin.sequence())
    const peers = Array.from({ length: config.peers }, (_, index) =>
      project(index + 1, seed)
    )
    const membership = peers.map((peer) => peer.sequence())
    if (!config.compact) membership.push(project(999, seed).sequence())
    for (const peer of peers) {
      for (const member of membership) peer.merge(member)
      outgoing.get(peer)!.length = 0
    }
    const snapshot = peers[0].sequence(),
      models = peers.map(() => initial.slice() as Values)
    let replayCheckpoint = snapshot,
      replayStart = 0

    for (const intent of config.intents) {
      const { author, id, width, frames, read } = intent,
        peer = peers[author],
        model = models[author],
        length = model.length,
        kind = length === 0 ? 0 : intent.kind,
        limit = length - (kind === 0 ? 0 : 1),
        at =
          intent.boundary === 0
            ? 0
            : intent.boundary === 1
              ? Math.floor(limit / 2)
              : intent.boundary === 2
                ? limit
                : intent.selector % (limit + 1),
        count = Math.min(width, length - at),
        payload = Array.from(
          { length: kind === 0 ? Math.max(1, frames) : frames },
          (_, i) => `${author}:${id}:${i}`
        )
      context = `local step ${id}, Author ${author + 1}`
      const emitted = outgoing.get(peer)!
      emitted.length = 0
      if (kind === 0) peer.insert({ value: payload.slice(), at })
      else if (kind === 1) peer.remove({ start: at, end: at + count })
      else peer.replace({ value: payload.slice(), start: at, end: at + count })
      model.splice(at, kind === 0 ? 0 : count, ...(kind === 1 ? [] : payload))
      const authored = emitted.splice(0)
      for (const delta of authored)
        packets.push({ id, delta: structuredClone(delta) })
      if (config.mode === 'live') {
        for (let receiver = 0; receiver < peers.length; ++receiver) {
          if (receiver === author) continue
          context = `delivery at step ${id}, Author ${receiver + 1}`
          for (const delta of authored)
            peers[receiver].apply(structuredClone(delta))
          for (const reply of outgoing.get(peers[receiver])!.splice(0))
            peer.apply(reply)
          models[receiver] = model.slice()
          inspect(peers[receiver], model)
        }
      }
      if (read === 0) inspect(peer, model)
      else if (read === 1)
        observations.push({
          context,
          actual: peer.footage(),
          expected: model.slice(),
        })
      else
        for (let at = 0; at < model.length; ++at)
          observations.push({
            context: `${context}: index ${at}`,
            actual: peer.frame({ at }),
            expected: model[at],
          })

      if (config.hydrate && id % 11 === 0) {
        context = `restart at step ${id}, Author ${author + 1}`
        const checkpoint = structuredClone(peer.sequence())
        const receivers =
          config.compact && config.mode === 'live'
            ? peers.map((_, index) => index)
            : [author]
        if (receivers.length > 1) {
          replayCheckpoint = checkpoint
          replayStart = packets.length
        }
        for (const receiver of receivers) {
          const restored = project(receiver + 1, checkpoint)
          inspect(restored, models[receiver])
          peers[receiver].destroy()
          peers[receiver] = restored
        }
      }
    }
    const snapshots = peers.map((peer, id) => ({
      id,
      state: structuredClone(peer.sequence()),
    }))
    const baseline = project(900, structuredClone(replayCheckpoint))
    for (const packet of packets.slice(replayStart))
      baseline.apply(structuredClone(packet.delta))
    context = 'chronological replay'
    const expected = inspect(baseline)
    if (config.mode !== 'live') {
      for (let receiver = 0; receiver <= peers.length; ++receiver) {
        const peer =
          receiver === peers.length
            ? project(800, structuredClone(snapshot))
            : peers[receiver]
        const entries: {
          id: number
          state?: Sequence<string, 'list'>
          delta?: Gossip<string, 'list'>
        }[] = config.mode === 'merge' ? snapshots : packets
        for (const [delivery, packet] of [
          ...order(entries, receiver),
          ...order(entries, receiver),
        ].entries()) {
          context = `${config.mode} delivery ${delivery}, Author ${receiver + 1}`
          if (packet.state) peer.merge(structuredClone(packet.state))
          else peer.apply(structuredClone(packet.delta))
        }
        context = `convergence, Author ${receiver + 1}`
        inspect(peer, expected)
        roundtrip(peer)
      }
    } else
      for (const [receiver, peer] of peers.entries()) {
        context = `live final, Author ${receiver + 1}`
        inspect(peer, expected)
        observations.push({
          context: `${context}: consumer view`,
          actual: views.get(peer)!.slice(),
          expected,
        })
        roundtrip(peer)
      }
    return { observations, violations }
  } finally {
    for (const projection of owned) projection.destroy()
  }
}
