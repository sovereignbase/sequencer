import { orderedModel } from '../.shared/model.ts'
import type { Benchmark } from '../.shared/types.ts'

/** Fixed 100-index Tuple: candidate history grows while the index range stays fixed. */
export const benchmark: Benchmark = {
  mode: 'tuple',
  fixed: true,
  maxLength: 100,
  readAttachments: false,
  createModel: (random) => orderedModel('tuple', random, 100),
  insert: (projection, at, value) => projection.insert({ at, value: [value] }),
  remove: (projection, at) => projection.remove({ start: at, end: at! + 1 }),
  replace: (projection, at, value) =>
    projection.replace({ start: at, end: at! + 1, value: [value] }),
  frame: (projection, at) => projection.frame({ at }),
}
