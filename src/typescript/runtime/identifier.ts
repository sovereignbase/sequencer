import { Bytes } from '@sovereignbase/bytecodec'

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
  return Bytes.base64url.encode(Bytes.generate(24))
}

/** Checks the canonical Base64URL representation of 24 bytes. */
export function isIdentifier(data: unknown): data is Identifier {
  try {
    if (typeof data !== 'string') throw null
    const buffer = Bytes.base64url.decode(data)
    return buffer.byteLength === 24 && Bytes.base64url.encode(buffer) === data
  } catch {
    return false
  }
}
