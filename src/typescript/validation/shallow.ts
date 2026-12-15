import { Projection } from '../class.js'
import type {
  ArrayFootageValidator,
  AttachmentValidator,
  Insertion,
  Mode,
  TupleFootageValidator,
} from '../types/type.js'

export function isInsertion<F, M extends Mode, A>(
  value: unknown,
  projection: Projection<F, M, A>,
  footageValidator?: ArrayFootageValidator<F, A> | TupleFootageValidator<F>,
  attachmentValidator?: AttachmentValidator<F, A>
): value is Insertion<F, M, A> {
  if (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length < 4 &&
    value[0] instanceof Uint8Array
  ) {
    if (value.length === 1) return true
    switch (projection.mode) {
      case 'array': {
        break
      }
      case 'text': {
        break
      }
      case 'tuple': {
        break
      }
    }

    return true
  }

  return false
}
