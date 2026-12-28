import { encode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import type { Checkpoint } from './types.ts'

/** Transport encoding is outside API timings and uses the default gzip settings. */
export function measureSequence(
  sequence: readonly unknown[]
): Omit<Checkpoint['snapshot'], 'causalEntries'> {
  const encoded = encode(sequence)
  return {
    cuesBytes: (sequence[1] as Uint8Array).byteLength,
    messagePackBytes: encoded.byteLength,
    gzipBytes: gzipSync(encoded).byteLength,
  }
}

/** Counts each delivered edit or acknowledgement once, excluding setup traffic. */
export function observeGossip(
  packet: unknown,
  sizes: Checkpoint['gossip']
): void {
  const encoded = encode(packet)
  ++sizes.messages
  sizes.messagePackBytes += encoded.byteLength
  sizes.gzipBytes += gzipSync(encoded).byteLength
  for (const entry of (packet as unknown[]).slice(1)) {
    sizes.cuesBytes +=
      entry instanceof Uint8Array
        ? entry.byteLength
        : ((entry as unknown[])[0] as Uint8Array).byteLength
  }
}
