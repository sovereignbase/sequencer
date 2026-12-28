import { orderedModel, character } from '../.shared/model.ts'
import type { Benchmark } from '../.shared/types.ts'

/** Dynamic text: one UTF-16 code unit per edit, with string-native Footage. */
export const benchmark: Benchmark = {
  mode: 'text',
  fixed: false,
  readAttachments: true,
  createModel: (random) => orderedModel('text', random),
  insert: (projection, at, value) =>
    projection.insert({ at, value: character(value) }),
  remove: (projection, at) => projection.remove({ start: at, end: at! + 1 }),
  replace: (projection, at, value) =>
    projection.replace({ start: at, end: at! + 1, value: character(value) }),
  frame: (projection, at) => projection.frame({ at }),
}
