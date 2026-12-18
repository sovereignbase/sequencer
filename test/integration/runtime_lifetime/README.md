# Runtime lifetime

Interleaved modes keep native history, Footage bindings and retained snapshots
independent. Failed native initialization and malformed trusted snapshots release
the allocated handle and leave subsequent constructors usable.

A controlled FinalizationRegistry delivers cleanup without relying on JS process
garbage collection timing. Cleanup releases each handle once; stale cleanup must
not destroy a new owner after handle reuse. Self-referential attachment payloads
follow the same ownership rule.

Run `npx vitest run test/integration/runtime_lifetime --coverage.enabled=false`.
