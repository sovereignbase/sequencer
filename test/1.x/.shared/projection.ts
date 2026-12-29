import { Projection } from '../../../dist/index.js'
import type { Options, State } from './fixture.ts'

/** Restores the constructor options captured with a wire artifact. */
export function project(
  options: Options,
  sequence?: unknown,
  stringFootage = options.mode === 'text',
  Constructor = Projection
) {
  return new Constructor<unknown, string>(
    4,
    sequence,
    options.mode.startsWith('tuple')
      ? {
          enabled: true,
          ...(options.mode === 'tuple-fixed' ? { maxLength: 8 } : {}),
        }
      : undefined,
    stringFootage,
    options.attachments
  )
}

/** Visible content and attachments must survive transport without changing. */
export function state(
  projection: Projection<unknown, string>,
  options: Options
): State {
  return {
    length: projection.length(),
    values: projection.values(undefined, undefined, options.mode === 'text'),
    ...(options.attachments ? { attachments: projection.attachments() } : {}),
  }
}
