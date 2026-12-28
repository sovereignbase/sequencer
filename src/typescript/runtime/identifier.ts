import {
  bytesFromBase64UrlString,
  bytesToBase64UrlString,
} from '@sovereignbase/bytecodec/base64'
import { generateBytes } from '@sovereignbase/bytecodec/util'
import { unknownError } from '../errors/class.js'

/**
 * 192-bit cryptographically random identifier.
 *
 * Assuming a shared global identifier space across:
 * - 10,000 independent service providers
 * - 1,000,000 new identifiers per second per provider
 * - 10,000 years of continuous generation
 *
 * Total identifiers generated:
 * n = 10,000 × 1,000,000 × 31,557,600 × 10,000 ≈ 3.16 × 10²¹
 *
 * Probability of at least one collision (birthday approximation):
 * P ≈ n(n - 1) / (2 × 2¹⁹²) ≈ 7.93 × 10⁻¹⁶
 *
 */
export type Identifier = ReturnType<typeof bytesToBase64UrlString>

/**
 * Generates a cryptographically random identifier.
 *
 * @returns A canonical, unpadded base64url identifier.
 */
export function generateIdentifier(): Identifier {
  return bytesToBase64UrlString(generateBytes(24))
}

/** Checks the canonical Base64URL representation of 24 bytes. */
export function isIdentifier(data: unknown): data is Identifier {
  try {
    if (typeof data !== 'string') throw null
    const buffer = bytesFromBase64UrlString(data)
    return buffer.byteLength === 24 && bytesToBase64UrlString(buffer) === data
  } catch {
    return false
  }
}

/** An unsigned 32-bit identifier. */
export type ShortIdentifier = number

/**
 * Reads a short identifier from the first four bytes in little-endian order.
 *
 * @param bytes At least four bytes are required. Additional bytes are ignored.
 * @returns An unsigned 32-bit identifier.
 * @throws {SequencerError} With code `UNKNOWN_ERROR` if reading fails.
 */
export function toShortIdentifier(bytes: Uint8Array): ShortIdentifier {
  try {
    return new DataView(
      bytes.buffer,
      bytes.byteOffset,
      bytes.byteLength
    ).getUint32(0, true)
  } catch (cause) {
    throw unknownError(cause, 'toShortIdentifier()')
  }
}

/** Checks whether the value is an unsigned 32-bit integer. */
export function isShortIdentifier(data: unknown): data is ShortIdentifier {
  return (
    Number.isInteger(data) &&
    (data as number) >= 0 &&
    (data as number) <= 0xffffffff
  )
}

/**
 * Reads a short identifier from the first four decoded bytes in little-endian order.
 *
 * @param base64url At least four decoded bytes are required. Additional bytes are ignored.
 * @returns An unsigned 32-bit identifier.
 * @throws {SequencerError} With code `UNKNOWN_ERROR` if decoding or reading fails.
 */
export function base64urlToShortIdentifier(base64url: string): ShortIdentifier {
  try {
    return toShortIdentifier(bytesFromBase64UrlString(base64url))
  } catch (cause) {
    throw unknownError(cause, 'base64urlToShortIdentifier()')
  }
}
