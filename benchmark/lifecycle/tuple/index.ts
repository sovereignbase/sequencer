import { orderedModel } from '../.shared/model.ts'
import type { Benchmark } from '../.shared/types.ts'

/** Fixed 100-index Tuple: insert into empty slots; replace occupied slots. */
export const benchmark: Benchmark = {
  mode: 'tuple',
  maxLength: 100,
  readAttachments: false,
  createModel: (random) => orderedModel('tuple', random, 100),
  insert: (projection, at, value) => projection.insert({ at, value: [value] }),
  remove: (projection, at) => projection.remove({ start: at, end: at! + 1 }),
  replace: (projection, at, value) =>
    projection.replace({ start: at, end: at! + 1, value: [value] }),
  frame: (projection, at) => projection.frame({ at }),
}
