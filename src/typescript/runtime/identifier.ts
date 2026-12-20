import {
  bytesFromBase64UrlString,
  bytesToBase64UrlString,
} from '@sovereignbase/bytecodec/base64'
import { generateBytes } from '@sovereignbase/bytecodec/util'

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
export type Identifier = Base64URLString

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
