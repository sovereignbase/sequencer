import { Projection } from './src/typescript/class.js'
import { valueTypeOf } from '@sovereignbase/utils'

const proj = new Projection<{ message: string }, 'array'>({
  mode: 'array',
  actorID: 0,
  trustedSequence: undefined,
  isValidFootage: (frame) =>
    frame !== null &&
    typeof frame === 'object' &&
    'message' in frame &&
    valueTypeOf(frame, 'message', (v) => typeof v === 'string'),
})

const proje = new Projection<Array<string>, 'array'>({
  mode: 'array',
  actorID: 0,
  trustedSequence: undefined,
  isValidFootage: (frame) =>
    Array.isArray(frame) && frame.every((v) => typeof v === 'string'),
})

proj.batch((batch) => {
  batch
})
