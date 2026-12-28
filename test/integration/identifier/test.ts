import { spawnSync } from 'node:child_process'
import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { SequencerError } from '../../../dist/index.js'
import {
  generateIdentifier,
  isIdentifier,
  toShortIdentifier,
  isShortIdentifier,
  base64urlToShortIdentifier,
} from '@sovereignbase/sequencer/identifier'

describe('identifier package export', () => {
  it.each(['module', 'commonjs'])(
    'loads %s without initializing Wasm',
    (format) => {
      const result = spawnSync(
        process.execPath,
        [
          '--input-type=' + format,
          '-e',
          `
        let wasmCalls = 0
        for (const key of ['Module', 'Instance', 'compile', 'instantiate'])
          WebAssembly[key] = () => { ++wasmCalls; throw new Error('Unexpected Wasm initialization') }
        const ids = ${format === 'module' ? "await import('@sovereignbase/sequencer/identifier')" : "require('@sovereignbase/sequencer/identifier')"}
        if (!ids.isIdentifier(ids.generateIdentifier())) throw new Error('Invalid generated identifier')
        if (ids.toShortIdentifier(Uint8Array.of(1, 2, 3, 4)) !== 67305985) throw new Error('Invalid short identifier')
        if (!ids.isShortIdentifier(0xffffffff)) throw new Error('Missing uint32 endpoint')
        if (wasmCalls !== 0) throw new Error('Attempted Wasm initialization')
        `,
        ],
        { encoding: 'utf8', windowsHide: true }
      )
      expect(result.error).toBeUndefined()
      expect(result.stderr).toBe('')
      expect(result.status).toBe(0)
    }
  )

  it('generates canonical 24-byte identifiers', () => {
    const identifier = generateIdentifier()
    expect(identifier).toMatch(/^[A-Za-z0-9_-]{32}$/)
    expect(isIdentifier(identifier)).toBe(true)
    expect(Buffer.from(identifier, 'base64url')).toHaveLength(24)
  })

  it('accepts canonical identifiers and rejects arbitrary non-identifiers', () => {
    fc.assert(
      fc.property(
        fc.uint8Array({ minLength: 24, maxLength: 24 }),
        fc.anything(),
        (bytes, input) => {
          expect(isIdentifier(Buffer.from(bytes).toString('base64url'))).toBe(
            true
          )
          expect(isIdentifier(input)).toBe(
            typeof input === 'string' && /^[A-Za-z0-9_-]{32}$/.test(input)
          )
        }
      )
    )
  })

  it('reads the first uint32 from bounded byte views and base64url strings', () => {
    fc.assert(
      fc.property(fc.uint8Array({ minLength: 4, maxLength: 96 }), (bytes) => {
        const backing = Uint8Array.of(99, 99, ...bytes, 88)
        const view = backing.subarray(2, 2 + bytes.length)
        const expected =
          bytes[0] + bytes[1] * 256 + bytes[2] * 65536 + bytes[3] * 16777216
        expect(toShortIdentifier(view)).toBe(expected)
        expect(
          base64urlToShortIdentifier(Buffer.from(view).toString('base64url'))
        ).toBe(expected)
      })
    )
  })

  it('accepts uint32 short identifiers and rejects values outside that domain', () => {
    fc.assert(
      fc.property(
        fc.oneof(fc.anything(), fc.integer({ min: 0, max: 0xffffffff })),
        (input) => {
          expect(isShortIdentifier(input)).toBe(
            typeof input === 'number' &&
              Number.isInteger(input) &&
              input >= 0 &&
              input <= 0xffffffff
          )
        }
      )
    )
    expect(isShortIdentifier(0)).toBe(true)
    expect(isShortIdentifier(0xffffffff)).toBe(true)
  })

  it('uses the package error class for malformed or insufficient input', () => {
    fc.assert(
      fc.property(fc.uint8Array({ maxLength: 3 }), (bytes) => {
        expect(() => toShortIdentifier(bytes)).toThrow(SequencerError)
        expect(() =>
          base64urlToShortIdentifier(Buffer.from(bytes).toString('base64url'))
        ).toThrow(SequencerError)
      })
    )
    expect(() => base64urlToShortIdentifier('!')).toThrow(SequencerError)
  })
})
