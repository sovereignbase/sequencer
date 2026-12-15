# Runtime

Every `Projection` calls one synchronous WASM instance loaded with the package.
The native runtime owns Structural Order, traversal, Session clocks, containment,
pending dependencies, removal frontiers and compaction. TypeScript retains generic Footage and
attaches it to public results without cloning its values.

Local operations trust their caller. `length`, `value` and `insert` use direct WASM
exports; other operations expose native coordinates, frontiers and spans through
pointers and counts. No worker, RPC, Promise or shared memory is involved.

Each Insertion has six uint32 coordinates, encoded as `Uint8Array` Cues.
Packing, bounds checks and coordinate reconstruction execute in WASM. Numeric
metadata arrays are not accepted. Sequences contain `[id, cues, footage]`, with
an optional attachment pool. Footage stays in canonical Insertion order.
Text mode retains UTF-16 strings; missing text Frames use NUL.

Incoming guards copy Cues once into the reusable ABI input buffer. WASM decodes
the complete entry or Sequence into one replaceable preparation before
application predicates inspect Footage and attachments. Guards do not change a
Projection. The runtime drops a rejection or continues the decoded preparation;
continuation never reads Cues again. A generation prevents callbacks from
continuing an overwritten preparation. Gossip entries are independent; a packed
entry or Sequence is accepted or rejected as a whole.
`batch()` uses the same native editing algorithms and returns one encoded Gossip
packet. Its callback editor has no per-edit Gossip result. Native coordinates
share local Session identities and clocks and retain eligible extension runs before encoding;
JavaScript combines the original Footage. Remote packet records receive separate
binding slots, so releasing one root cannot release another root's content.
Single-Frame text packets retain individual code units rather than the full
packet string in each binding. The editor closes when its callback returns;
completed edits remain if that callback throws.
WASM omits predictable coordinate fields and shares Session identities within
encoded packets. Footage is never packed in WASM.

`npm run build` builds C++/WASM and bundles the synchronous TS package. WASM
starts with 1 MiB of ordinary memory and grows as needed. `destroy()` releases
native state and retained content; subsequent calls throw, and repeated
destruction is safe. Finalization releases unreachable instances.

Library-reported failures use the exported `SequencerError`:
`BATCH_CLOSED` identifies an editor used outside its callback scope.
`PROJECTION_DESTROYED` identifies a released instance and
`NATIVE_OPERATION_FAILED` identifies a failure reported by native dispatch.
`STRING_ENCODING_FAILED` identifies a failed Footage concatenation and preserves
its original `cause`. Operation-failure messages name the public method. Invalid remote input still
returns `undefined`. Unexpected errors use `UNKNOWN_ERROR`, name the public call
and retain the original error as `cause`. Existing Sequencer errors pass through unchanged. Error creation
and method-name lookup run only on failure.
