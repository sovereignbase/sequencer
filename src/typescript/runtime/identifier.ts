import { Bytes } from '@sovereignbase/bytecodec'

export type Identifier = Base64URLString

/**
 * Generates a cryptographically random identifier.
 *
 * @returns A canonical, unpadded base64url identifier.
 */
export function generateIdentifier(): Identifier {
  return Bytes.base64url.encode(Bytes.generate(16))
}

/** Checks the canonical Base64URL representation of sixteen bytes. */
export function isIdentifier(data: unknown): data is Identifier {
  try {
    if (typeof data !== 'string') throw null
    const buffer = Bytes.base64url.decode(data)
    return buffer.byteLength === 16 && Bytes.base64url.encode(buffer) === data
  } catch {
    return false
  }
}
