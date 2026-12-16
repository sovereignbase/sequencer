import { Projection } from './src/typescript/class.js'

const proj = new Projection<{ aasi: string; matti: number }, 'array'>({
  mode: 'array',
  actorID: 0,
  trustedSequence: undefined,
  isValidFootage: (frame) =>
    frame !== null &&
    typeof frame === 'object' &&
    'aasi' in frame &&
    valueTypeOf(frame, 'aasi', (value) => typeof value === 'string') &&
    'matti' in frame &&
    valueTypeOf(frame, 'matti', (value) => typeof value === 'number'),
})

const proje = new Projection<Array<string>, 'array'>({
  mode: 'array',
  actorID: 0,
  trustedSequence: undefined,
  isValidFootage: (frame) =>
    Array.isArray(frame) && frame.every((value) => typeof value === 'string'),
})

proj.batch((batch) => {
  batch
})

function valueTypeOf<O extends object, K extends keyof O, V extends O[K]>(
  object: O,
  key: K,
  isValidIf: (value: O[K]) => value is V
): object is O & Record<K, V> {
  return isValidIf(object[key])
}
