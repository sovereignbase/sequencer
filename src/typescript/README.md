### Rule 1: Keep TypeScript minimal

Do as little work in TypeScript as possible.

At untrusted boundaries, TypeScript checks the model's outer shape and application values. WASM decodes and validates Cues once; accepted data continues from those decoded records. Footage and attachments remain in JavaScript.

Local operations trust their caller. Indexes, ranges, arrays, and other arguments must already be valid. Invalid local input is a programming error and may throw; no validation pass or fallback result is promised.

Network input is untrusted and must be validated by `apply` and `merge`.

### Rule 2: Keep the public model consistent

Public signatures follow the configured array, text or tuple mode. Gossip and Sequence carry the Projection identifier and binary Cues. Do not retain obsolete wire formats or duplicate validation paths.
