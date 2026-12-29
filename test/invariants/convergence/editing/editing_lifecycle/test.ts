import { emptySequence, publish } from '../../../../.helpers/replica.ts'
/** Visible length, bulk Footage and indexed reads must agree after local edits and hydration. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
const expect_projection = <T>(
  projection: Projection<'list', T>,
  expected: Array<T>
): void => {
  expect(projection.footage()).toEqual(expected)
  expect(projection.length).toBe(expected.length)
  expect(
    Array.from({ length: projection.length }, (_, index) =>
      projection.frame({ at: index })
    )
  ).toEqual(expected)
}
describe('local editing lifecycle', () => {
  it('preserves visible values through local edits and reconstruction', () => {
    let projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    projection.insert({ value: ['a', 'b', 'c'], at: 0 })
    expect_projection(projection, ['a', 'b', 'c'])
    projection.insert({ value: ['d', 'e', 'f'], at: 3 })
    expect_projection(projection, ['a', 'b', 'c', 'd', 'e', 'f'])
    projection.insert({ value: ['g', 'h', 'i'], at: 0 })
    expect_projection(projection, ['g', 'h', 'i', 'a', 'b', 'c', 'd', 'e', 'f'])
    projection.insert({ value: ['j', 'k', 'l'], at: 3 })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
    ])
    projection.insert({ value: ['m', 'n', 'o'], at: 5 })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'm',
      'n',
      'o',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
    ])
    projection.insert({ value: ['p', 'q', 'r'], at: projection.length })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'm',
      'n',
      'o',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'p',
      'q',
      'r',
    ])
    projection.insert({ value: ['s', 't', 'u'], at: 0 })
    expect_projection(projection, [
      's',
      't',
      'u',
      'g',
      'h',
      'i',
      'j',
      'k',
      'm',
      'n',
      'o',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'p',
      'q',
      'r',
    ])
    projection.replace({ value: ['v', 'w', 'x'], start: 0, end: 3 })
    expect_projection(projection, [
      'v',
      'w',
      'x',
      'g',
      'h',
      'i',
      'j',
      'k',
      'm',
      'n',
      'o',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'p',
      'q',
      'r',
    ])
    projection.remove({ start: 0, end: 3 })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'm',
      'n',
      'o',
      'l',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'p',
      'q',
      'r',
    ])
    projection.remove({ start: 5, end: 9 })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'p',
      'q',
      'r',
    ])
    projection.replace({ value: ['y', 'z'], start: 10, end: 12 })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'a',
      'b',
      'c',
      'd',
      'e',
      'y',
      'z',
      'q',
      'r',
    ])
    projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: projection.sequence(),
    })
    expect_projection(projection, [
      'g',
      'h',
      'i',
      'j',
      'k',
      'a',
      'b',
      'c',
      'd',
      'e',
      'y',
      'z',
      'q',
      'r',
    ])
  })
})
