/** Test-only diagnostics and isolated controls; absent from production builds. */
#include <climits>
#include <cstdint>
#include <cstdlib>
#include <emscripten/emscripten.h>
#include <sanitizer/asan_interface.h>
#include <sanitizer/lsan_interface.h>

EM_JS(void, sanitizer_failure, (), {
  globalThis.__sequencerSanitizers.failed = true;
  console.error("SEQUENCER_SANITIZER_FAILURE");
});

extern "C" {
const char *__asan_default_options() { return "detect_leaks=1:halt_on_error=1:abort_on_error=1"; }
const char *__ubsan_default_options() { return "halt_on_error=1:print_stacktrace=1"; }
void __asan_on_error() { sanitizer_failure(); }
void __ubsan_on_report() { sanitizer_failure(); }

/** Checks allocations unreachable from native roots after a test has released its owners. */
EMSCRIPTEN_KEEPALIVE int runtime_check_sanitizers() { return __lsan_do_recoverable_leak_check(); }

/** Runs only in disposable control processes to verify that instrumentation fails closed. */
EMSCRIPTEN_KEEPALIVE void runtime_sanitizer_probe(int kind) {
  if (kind == 0) {
    auto *value = static_cast<volatile char *>(std::malloc(1));
    value[1] = 0;
  } else if (kind == 1) {
    volatile int value = INT_MAX;
    value = value + 1;
  } else {
    [[maybe_unused]] static volatile std::uintptr_t discarded;
    discarded = reinterpret_cast<std::uintptr_t>(std::malloc(17));
    discarded = 0;
  }
}
}
