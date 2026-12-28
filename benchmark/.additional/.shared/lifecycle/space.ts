import { encode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import type { Sequence } from '../../../../dist/index.js'
import type { EncodedSequenceSizes } from '../../../.shared/types.ts'

/**
 * Measures transport encodings outside the public API's timed regions.
 * @param sequence Complete checkpoint Sequence, including Footage and acknowledgements.
 * @returns JSON and MessagePack sizes, before and after level-nine gzip.
 */
export function measureEncodedSequence(
  sequence: Sequence<number, 'list' | 'text'>
): EncodedSequenceSizes {
  const json = Buffer.from(JSON.stringify(sequence))
  const messagePack = encode(sequence)
  return {
    jsonBytes: json.byteLength,
    jsonGzipBytes: gzipSync(json, { level: 9 }).byteLength,
    messagePackBytes: messagePack.byteLength,
    messagePackGzipBytes: gzipSync(messagePack, { level: 9 }).byteLength,
  }
}
