import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../../../../src/typescript/class.js'
import { sequenceMetadata } from '../../../../../benchmark/.shared/sequence.ts'
import { acknowledgement } from '../../../../.shared/cues.ts'

describe.each(['map', 'list', 'text', 'tuple', 'value'] as const)(
  'Packed and ordinary Gossip in %s mode',
  (mode) => {
    it('converges during offline edits and drops every eligible mask after complete acknowledgements', () => {
      const peers: Peer[] = [],
        outgoing = new Map<Peer, unknown[]>(),
        violations: unknown[] = [],
        packets: unknown[] = []
      function project(authorID: number, trustedSequence?: unknown) {
        const projection = new Projection<Mode, string>({
          mode,
          authorID,
          trustedSequence,
          ...(mode === 'tuple' ? { maxLength: 8 } : {}),
        })
        peers.push(projection)
        outgoing.set(projection, [])
        projection.addEventListener('gossip', (event) =>
          outgoing.get(projection)!.push(event.detail)
        )
        projection.addEventListener('violation', (event) =>
          violations.push(event.detail)
        )
        return projection
      }
      try {
        const first = project(1)
        first.apply([
          first.id,
          acknowledgement([1]),
          acknowledgement([2]),
          acknowledgement([3]),
        ])
        if (mode === 'map')
          for (let at = 0; at < 8; ++at) first.insert({ value: String(at), at })
        else
          first.insert({
            value:
              mode === 'text'
                ? 'abcdefgh'
                : mode === 'value'
                  ? 'initial'
                  : ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
            at: mode === 'value' ? undefined : 0,
          })
        const initial = first.sequence()
        project(2, initial)
        project(3, initial)
        for (const queue of outgoing.values()) queue.length = 0
        let seed = 0x13579bdf
        const random = () => {
          seed ^= seed << 13
          seed ^= seed >>> 17
          seed ^= seed << 5
          return seed >>> 0
        }
        for (let round = 0; round < 2; ++round)
          for (const [author, peer] of peers.entries()) {
            const edits = () => {
              for (let ordinal = 0; ordinal < 32; ++ordinal)
                edit(peer, random(), ordinal, `${author}:${round}:${ordinal}`)
            }
            if (author === 1) edits()
            else peer.group(edits)
            packets.push(...outgoing.get(peer)!.splice(0))
          }
        const orders = [
          packets,
          packets.slice().reverse(),
          [
            ...packets.filter((_, at) => at % 2),
            ...packets.filter((_, at) => !(at % 2)),
          ],
        ]
        for (const [index, peer] of peers.entries())
          for (const packet of orders[index]) {
            peer.apply(packet)
            peer.apply(packet)
          }
        expect(violations).toEqual([])
        for (const peer of peers) expect(view(peer)).toEqual(view(first))

        for (const queue of outgoing.values()) queue.length = 0
        first.replace({
          value:
            mode === 'text' || mode === 'map' || mode === 'value' ? '!' : ['!'],
          start: mode === 'value' ? undefined : 0,
          end:
            mode === 'map' || mode === 'value'
              ? undefined
              : Math.min(1, first.length),
        })
        const boundary = outgoing.get(first)!.splice(0)
        for (const peer of peers)
          for (const packet of boundary) peer.apply(packet)
        for (const queue of outgoing.values()) queue.length = 0
        const finalMasks: unknown[] = []
        for (const peer of peers) {
          peer.remove({
            start: mode === 'value' ? undefined : 0,
            end: mode === 'map' || mode === 'value' ? undefined : 1,
          })
          finalMasks.push(...outgoing.get(peer)!.splice(0))
        }
        for (const peer of peers)
          for (const packet of finalMasks) peer.apply(packet)
        const replies = peers.flatMap((peer) => outgoing.get(peer)!.splice(0))
        for (const peer of peers) for (const reply of replies) peer.apply(reply)
        expect(violations).toEqual([])
        for (const peer of peers) {
          expect(view(peer)).toEqual(view(first))
          const snapshot = peer.sequence(),
            metadata = sequenceMetadata(snapshot[1])
          expect(metadata.insertions.every((row) => row[5] > 0)).toBe(true)
          const restored = new Projection<Mode, string>({
            mode,
            authorID: 1,
            trustedSequence: snapshot,
            ...(mode === 'tuple' ? { maxLength: 8 } : {}),
          })
          try {
            expect(view(restored)).toEqual(view(first))
          } finally {
            restored.destroy()
          }
        }
      } finally {
        for (const peer of peers) peer.destroy()
      }
    })
  }
)

type Peer = Projection<Mode, string>
function view(peer: Peer): unknown {
  return peer.mode === 'map'
    ? new Map(
        peer.footage({ withAttachments: true }) as [string | number, string][]
      )
    : peer.footage()
}
function edit(peer: Peer, selector: number, ordinal: number, value: string) {
  const mode = peer.mode,
    scalar = mode === 'map' || mode === 'value',
    length = peer.length,
    at =
      mode === 'value'
        ? undefined
        : mode === 'map' || mode === 'tuple'
          ? selector % 8
          : selector % (length + 1),
    input = mode === 'text' || scalar ? value : [value]
  if (scalar) {
    if (ordinal % 3 === 1) peer.remove({ start: at })
    else peer.replace({ value: input, start: at })
  } else if (!length || at === length || ordinal % 3 === 0)
    peer.insert({ value: input, at })
  else if (ordinal % 3 === 1)
    peer.remove({ start: at, end: (at as number) + 1 })
  else peer.replace({ value: input, start: at, end: (at as number) + 1 })
}
