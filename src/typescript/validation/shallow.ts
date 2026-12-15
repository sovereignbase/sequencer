import type { Projection } from '../class.js'
import type {
  Mode,
  Insertion,
  Acknowledgement,
  Gossip,
  Sequence,
} from '../types/type.js'
import { isIdentifier } from '../Identifier/class.js'
import { array } from 'node:stream/iter'

export function isInsertion<F, M extends Mode, A>(
  data: unknown,
  projection: Projection<F, M, A>
): data is Insertion<F, M, A> {
  if (
    Array.isArray(data) &&
    data.length > 0 &&
    data.length < 4 &&
    data[0] instanceof Uint8Array
  ) {
    if (data.length === 1) return true
    switch (projection.mode) {
      case 'array': {
        if (
          Array.isArray(data[1]) &&
          typeof projection.isValidFootage === 'function' &&
          !data[1].every((frame) =>
            projection.isValidFootage(frame, projection)
          )
        )
          return false

        if (
          data[2] &&
          typeof projection.isValidAttachment === 'function' &&
          !projection.isValidAttachment(data[2], projection)
        )
          return false

        break
      }
      case 'text': {
        if (data[1] && typeof data[1] !== 'string') return false
        if (
          data[2] &&
          typeof projection.isValidAttachment === 'function' &&
          !projection.isValidAttachment(data[2], projection)
        )
          return false
        break
      }
      case 'tuple': {
        if (data.length > 2) return false
        if (
          Array.isArray(data[1]) &&
          typeof projection.isValidFootage === 'function' &&
          !data[1].every((frame) =>
            projection.isValidFootage(index, frame, projection)
          )
        )
          return false

        break
      }
    }
  }

  return false
}

export function isAcknowledgement(data: unknown): data is Acknowledgement {
  return data instanceof Uint8Array
}

export function isGossip<F, M extends Mode, A>(
  data: unknown,
  projection: Projection<F, M, A>
): data is Gossip<F, M, A> {
  if (!Array.isArray(data)) return false

  for (let i = 0; i < data.length; i++) {
    if (i === 0 && !isIdentifier(data[i])) return false
    else if (!isAcknowledgement(data[i]) && !isInsertion(data[i], projection))
      return false
  }

  return true
}

export function isSequence<F, M extends Mode, A>(
  data: unknown
): data is Sequence<F, M, A> {
  return false
}
