export function asserts() {
  if (
    !inclusiveStart ||
    !Number.isSafeInteger(inclusiveStart) ||
    inclusiveStart < 0
  )
    throw new SequencerError(
      'CALLER_ERROR',
      '`inclusiveStart` must be a positive integer.'
    )

  if (
    !exclusiveEnd ||
    !Number.isSafeInteger(exclusiveEnd) ||
    exclusiveEnd > this.length
  )
    throw new SequencerError(
      'CALLER_ERROR',
      '`exclusiveEnd` must be a positive integer within projection `length`.'
    )

  if (
    this.mode === 'array' &&
    (!Array.isArray(footage) ||
      !footage.every((f) => this.isValidFootage(f, this)))
  )
    throw new SequencerError(
      'CALLER_ERROR',
      '`exclusiveEnd` must be a positive integer within projection `length`.'
    )

  if (this.mode === 'text' && typeof footage !== 'string')
    throw new SequencerError(
      'CALLER_ERROR',
      '`footage` must be a string in text mode.'
    )

  if (
    this.mode === 'tuple' &&
    (!Array.isArray(footage) ||
      !footage.every((f) => this.isValidFootage(inclusiveStart, footage, this)))
  )
    throw new SequencerError(
      'CALLER_ERROR',
      '`exclusiveEnd` must be a positive integer within projection `length`.'
    )
}
