import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'

describe.each(modes())('Projection convergence in %s mode', (mode) => {
  it('converges after concurrent edits, partial delivery, restarts and duplicate reordered delivery', () => {
    return fc.assert(
      fc.property(history(), (history) => {
        const { observations, violations } = replay(mode, history)
        expect(violations).toEqual([])
        for (const { context, actual, expected } of observations)
          expect(actual, context).toEqual(expected)
      }),
      { numRuns: 100 }
    )
  })
})

describe.each(['list', 'text'] as const)(
  'Projection extension replay in %s mode',
  (mode) => {
    it('keeps masked endpoint descendants before a delayed suffix', () => {
      const { observations, violations } = replay(mode, maskedEndpointHistory())
      expect(violations).toEqual([])
      for (const { context, actual, expected } of observations)
        expect(actual, context).toEqual(expected)
      expect(
        observations.find(({ context }) => context === 'final delivery 3')
          ?.actual
      ).toEqual(mode === 'text' ? 'BAAA' : [1, 0, 0, 0])
    })
  }
)

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}

/** A delayed suffix follows an endpoint whose inserted content was already removed. */
function maskedEndpointHistory(): History {
  const operations = [
    ['insert', 0, 1],
    ['insert', 1, 1],
    ['insert', 0, 1],
    ['remove', 0, 1],
    ['insert', 1, 1],
    ['remove', 3, 1],
    ['insert', 0, 1],
    ['remove', 0, 3],
    ['insert', 0, 1],
    ['insert', 0, 1],
    ['insert', 0, 1, 1],
  ] as const
  return {
    peers: 2,
    operations: operations.map(([kind, index, width, value = 0]) => ({
      author: 0,
      kind: kind === 'insert' ? 0 : 1,
      index,
      width,
      value,
      delivery: 0,
    })),
    order: [1, 0, 0, 0, -1, 0, 0],
  }
}
function history() {
  return fc.record({
    peers: fc.integer({ min: 2, max: 4 }),
    operations: fc.array(
      fc.record({
        author: fc.nat(100),
        kind: fc.integer({ min: 0, max: 2 }),
        index: fc.nat(1000),
        width: fc.integer({ min: 1, max: 4 }),
        value: fc.integer(),
        delivery: fc.nat(100),
      }),
      { minLength: 6, maxLength: 60 }
    ),
    order: fc.array(fc.integer(), { minLength: 1, maxLength: 20 }),
  })
}
type History =
  ReturnType<typeof history> extends fc.Arbitrary<infer T> ? T : never
type Peer = Projection<Mode, unknown, unknown>
type Observation = { context: string; actual: unknown; expected: unknown }

function replay(mode: Mode, history: History) {
  const owned: Peer[] = [],
    packets: unknown[] = [],
    observations: Observation[] = [],
    violations: unknown[] = [],
    outgoing = new Map<Peer, unknown[]>(),
    consumers = new Map<Peer, unknown>()
  let context = 'initial state'
  function project(authorID: number, trustedSequence?: unknown) {
    const projection = new Projection<Mode, unknown, unknown>({
      mode,
      authorID,
      trustedSequence,
      ...(mode === 'tuple' ? { maxLength: 8 } : {}),
    })
    owned.push(projection)
    outgoing.set(projection, [])
    consumers.set(projection, view(projection))
    projection.addEventListener('gossip', (event) =>
      outgoing.get(projection)!.push(event.detail)
    )
    projection.addEventListener('violation', (event) =>
      violations.push(event.detail)
    )
    projection.addEventListener('change', (event) => {
      let consumer = consumers.get(projection)
      if (mode === 'value') consumer = event.detail
      else if (mode === 'map') {
        const values = consumer as Map<string | number, unknown>
        for (const entry of event.detail as unknown[][]) {
          if (entry.length === 1) values.delete(entry[0] as string | number)
          else values.set(entry[0] as string | number, entry[1])
        }
      } else if (mode === 'tuple') {
        for (const [at, value] of event.detail as [number, unknown][])
          (consumer as unknown[])[at] = value
      } else
        for (const [start, end, footage] of event.detail as [
          number,
          number,
          (string | unknown[])?,
        ][]) {
          if (mode === 'text')
            consumer =
              (consumer as string).slice(0, start) +
              (footage ?? '') +
              (consumer as string).slice(end)
          else
            (consumer as unknown[]).splice(
              start,
              end - start,
              ...((footage ?? []) as unknown[])
            )
        }
      consumers.set(projection, consumer)
      observations.push({
        context: `${context}: consumer changes`,
        actual: clone(consumer),
        expected: view(projection),
      })
    })
    return projection
  }

  try {
    // Author 0 remains registered and offline, so delayed edits retain their anchors.
    const origin = project(0),
      seed = origin.sequence(),
      peers = Array.from({ length: history.peers }, (_, index) =>
        project(index + 1, seed)
      ),
      membership = peers.map((peer) => peer.sequence())
    for (const peer of peers)
      for (const snapshot of membership) peer.merge(snapshot)
    const initial = peers[0].sequence()
    for (const [step, operation] of history.operations.entries()) {
      const author = operation.author % peers.length,
        peer = peers[author],
        emitted = outgoing.get(peer)!
      context = `step ${step}, Author ${author + 1}`
      const before = view(peer)
      emitted.length = 0
      const expected = edit(peer, before, operation)
      observations.push({
        context: `${context}: local model`,
        actual: view(peer),
        expected,
      })
      const authored = emitted
        .splice(0)
        .map((packet) => structuredClone(packet))
      packets.push(...authored)
      if (operation.delivery % 3 === 0) {
        const receiver =
          (author + 1 + (operation.delivery % (peers.length - 1))) %
          peers.length
        for (const packet of authored) peers[receiver].apply(packet)
      }
      if (step % 11 === 10) {
        const checkpoint = peer.sequence(),
          restored = project(author + 1, structuredClone(checkpoint))
        observations.push({
          context: `${context}: restart`,
          actual: view(restored),
          expected: view(peer),
        })
        peer.destroy()
        peers[author] = restored
      }
    }
    const snapshots = peers.map((peer) => structuredClone(peer.sequence())),
      baseline = project(900, initial)
    for (const packet of packets) baseline.apply(packet)
    const expected = view(baseline),
      shuffled = packets
        .map((packet, index) => ({
          packet,
          index,
          key: history.order[index % history.order.length],
        }))
        .sort((a, b) => a.key - b.key || a.index - b.index)
        .map(({ packet }) => packet)
    const targets = [...peers, project(901, initial), project(902, initial)]
    for (const [index, target] of targets.entries()) {
      context = `final delivery ${index}`
      const order = index % 2 ? shuffled : packets.slice().reverse()
      for (const packet of [...order, ...order])
        target.apply(structuredClone(packet))
      observations.push({ context, actual: view(target), expected })
      for (const snapshot of snapshots.slice().reverse()) target.merge(snapshot)
      observations.push({
        context: `${context}: merge`,
        actual: view(target),
        expected,
      })
      const restored = project(1000 + index, structuredClone(target.sequence()))
      observations.push({
        context: `${context}: hydration`,
        actual: view(restored),
        expected,
      })
    }
    return { observations, violations }
  } finally {
    for (const peer of owned) peer.destroy()
  }
}

function edit(
  peer: Peer,
  before: unknown,
  operation: History['operations'][number]
): unknown {
  const { kind, index, width, value } = operation,
    mode = peer.mode
  if (mode === 'map') {
    const key = index % 8,
      expected = new Map(before as Map<number, unknown>)
    if (kind === 1) {
      peer.remove({ start: key })
      expected.delete(key)
    } else {
      peer.replace({ value, start: key })
      expected.set(key, value)
    }
    return expected
  }
  if (mode === 'value') {
    if (kind === 1) peer.remove()
    else peer.replace({ value })
    return kind === 1 ? undefined : value
  }
  if (mode === 'tuple') {
    const at = index % 8,
      end = Math.min(8, at + width),
      expected = (before as unknown[]).slice()
    if (kind === 1) {
      peer.remove({ start: at, end })
      expected.fill(undefined, at, end)
    } else {
      peer.replace({ value: [value], start: at, end })
      expected.fill(undefined, at, end)
      expected[at] = value
    }
    return expected
  }
  const length =
      mode === 'text'
        ? (before as string).length
        : (before as unknown[]).length,
    at = index % (length + 1),
    end = Math.min(length, at + width),
    input = mode === 'text' ? String.fromCharCode(65 + (value & 15)) : [value]
  if (kind === 0) peer.insert({ value: input, at })
  else if (kind === 1) peer.remove({ start: at, end })
  else peer.replace({ value: input, start: at, end })
  const remove = kind === 0 ? 0 : end - at,
    inserted = kind === 1 ? (mode === 'text' ? '' : []) : input
  if (mode === 'text')
    return (
      (before as string).slice(0, at) +
      inserted +
      (before as string).slice(at + remove)
    )
  const expected = (before as unknown[]).slice()
  expected.splice(at, remove, ...(inserted as unknown[]))
  return expected
}
function view(peer: Peer): unknown {
  return peer.mode === 'map'
    ? new Map(
        peer.footage({ withAttachments: true }) as [string | number, unknown][]
      )
    : peer.footage()
}
function clone(value: unknown): unknown {
  return value instanceof Map
    ? new Map(value)
    : Array.isArray(value)
      ? value.slice()
      : value
}
