import { orderedModel } from '../.shared/model.ts'
import type { Benchmark } from '../.shared/types.ts'

/** Dynamic list: insert shifts values; remove and replace select one Frame. */
export const benchmark: Benchmark = {
  mode: 'list',
  fixed: false,
  readAttachments: true,
  createModel: (random) => orderedModel('list', random),
  insert: (projection, at, value) => projection.insert({ at, value: [value] }),
  remove: (projection, at) => projection.remove({ start: at, end: at! + 1 }),
  replace: (projection, at, value) =>
    projection.replace({ start: at, end: at! + 1, value: [value] }),
  frame: (projection, at) => projection.frame({ at }),
}
