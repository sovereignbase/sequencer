import { SequencerError } from '../errors/class.js'

/** Erased predicates retained only by a validated Projection or active editor. */
export type Validators = {
  footage?: (value: unknown, index: number) => boolean
  attachment?: (value: unknown) => boolean
}

/** Reports which provided value failed; user exceptions propagate to local calls. */
function check(
  validators: Validators,
  values: ReadonlyArray<unknown> | string | undefined,
  start: number,
  end: number,
  index: number,
  attachment: unknown
): number {
  if (validators.footage && values)
    for (let at = start; at < end; ++at) {
      const value = values[at]
      if (value !== undefined && !validators.footage(value, index + at - start))
        return 1
    }
  if (validators.attachment && attachment !== undefined) {
    if (!validators.attachment(attachment)) return 2
  }
  return 0
}

/** Rejects a local edit before it changes replication state. */
export function validateLocal(
  validators: Validators,
  values: ReadonlyArray<unknown> | string,
  index: number,
  attachment: unknown
): void {
  if (!values.length) return
  const failure = check(validators, values, 0, values.length, index, attachment)
  if (failure)
    throw new SequencerError(
      failure === 1
        ? 'FOOTAGE_VALIDATION_FAILED'
        : 'ATTACHMENT_VALIDATION_FAILED',
      failure === 1
        ? 'Footage validation failed.'
        : 'Attachment validation failed.'
    )
}
