import { Bytes } from '@sovereignbase/bytecodec'

export type Identifier = Base64URLString

/**
 * Generates a cryptographically random identifier.
 *
 * @param byteLength - Number of random bytes represented by the identifier.
 * @returns A canonical, unpadded base64url identifier.
 */
export function generateIdentifier(): Identifier {
  return Bytes.base64url.encode(Bytes.generate(16))
}

/**
 * Checks the canonical base64url representation and decoded byte length.
 *
 * @param value - Candidate identifier.
 * @param byteLength - Required decoded byte length.
 * @returns Whether the value is a canonical identifier of the required size.
 */
export function isIdentifier(data: unknown): data is Identifier {
  try {
    if (typeof data !== 'string') throw null
    const buffer = Bytes.base64url.decode(data)
    return buffer.byteLength === 16 && Bytes.base64url.encode(buffer) === data
  } catch {
    return false
  }
}
