declare global {
  var __sequencerSanitizers: { failed: boolean; check?: () => void } | undefined
}

/** A caught native exception must not turn a sanitizer diagnostic into a passing test. */
export function checkSanitizers(): void {
  if (globalThis.__sequencerSanitizers?.failed)
    throw new Error('WASM sanitizer failure')
  globalThis.__sequencerSanitizers?.check?.()
}

/** Forwards diagnostics from integration pages before those pages can be closed. */
export function markSanitizerFailure(): void {
  const state = (globalThis.__sequencerSanitizers ??= { failed: false })
  state.failed = true
}
