### Rule 1: Keep TypeScript minimal

Do as little work in TypeScript as possible.

At untrusted boundaries, TypeScript checks the model's outer shape and application values. WASM decodes and validates Cues once; accepted data continues from those decoded records. Footage and attachments remain in JavaScript.

The Projection class validates local arguments and application values. The runtime trusts those checked arguments; it does not repeat incoming-data validation for local edits.

Network input is untrusted and must be validated by `apply` and `merge`.

### Rule 2: Keep the public model consistent

Public signatures follow the configured dict, list, text, tuple or value mode. Gossip and Sequence carry the Projection identifier and binary Cues. Reuse the existing conflict and causality algorithms; do not retain obsolete wire formats or duplicate validation paths.
