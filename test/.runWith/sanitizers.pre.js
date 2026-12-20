// Each realm audits its own module instances; temporary benchmark instances stay collectible.
var sanitizerState = (globalThis.__sequencerSanitizers ??= { failed: false })
sanitizerState.modules ??= []
sanitizerState.modules.push(
  typeof WeakRef === 'function' ? new WeakRef(Module) : { deref: () => Module }
)
sanitizerState.check ??= function () {
  if (sanitizerState.failed) throw new Error('WASM sanitizer failure')
  sanitizerState.modules = sanitizerState.modules.filter((reference) => {
    const instance = reference.deref()
    if (!instance) return false
    if (instance._runtime_check_sanitizers()) {
      sanitizerState.failed = true
      throw new Error('WASM LeakSanitizer failure')
    }
    return true
  })
  if (sanitizerState.failed) throw new Error('WASM sanitizer failure')
}
