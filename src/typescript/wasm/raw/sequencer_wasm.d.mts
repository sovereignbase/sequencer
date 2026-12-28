// TypeScript bindings for emscripten-generated code.  Automatically generated at compile time.
declare namespace RuntimeExports {
    let HEAPU32: Uint32Array;
    let HEAPU8: Uint8Array;
}
interface WasmModule {
  _runtime_allocated(): number;
  _runtime_seed(_0: number): void;
  _runtime_reserve(_0: number): number;
  _runtime_prepare(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _runtime_drop(_0: number): void;
  _runtime_continue(_0: number, _1: number, _2: number, _3: number): number;
  _runtime_project(_0: number, _1: number, _2: number, _3: number): void;
  _runtime_batch_begin(_0: number, _1: number): number;
  _runtime_batch_append(_0: number, _1: number, _2: number, _3: number): void;
  _runtime_batch_edit(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): number;
  _runtime_batch_end(_0: number, _1: number): number;
  _runtime_dispatch(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number): number;
  _runtime_length(_0: number): number;
  _runtime_mode(_0: number): number;
  _runtime_causal_entries(): number;
  _runtime_insert_binary(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _runtime_value(_0: number, _1: number): number;
  _runtime_values(_0: number, _1: number, _2: number): number;
  _runtime_entries(_0: number): number;
  _runtime_snapshot_attachments(_0: number, _1: number, _2: number): number;
}

export type MainModule = WasmModule & typeof RuntimeExports;
export default function MainModuleFactory (options?: unknown): MainModule;
