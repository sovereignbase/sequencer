import createModule from '../../src/typescript/wasm/raw/sequencer_wasm.mjs'
import { checkSanitizers } from './check.ts'

const module = createModule() as ReturnType<typeof createModule> & {
  _runtime_sanitizer_probe?: (kind: number) => void
}
const kind = process.argv[2]
if (kind === 'production') {
  if (module._runtime_sanitizer_probe || globalThis.__sequencerSanitizers)
    throw new Error('Production WASM contains test instrumentation')
} else {
  if (!module._runtime_sanitizer_probe)
    throw new Error('Sanitizer instrumentation is missing')
  try {
    module._runtime_sanitizer_probe(Number(kind))
  } catch {
    /* The audit must still fail when an application catches the trap. */
  }
  checkSanitizers()
}
