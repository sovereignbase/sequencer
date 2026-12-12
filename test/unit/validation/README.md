# Application validation

Constructor predicates accept provided Footage and attachments. Tuple predicates
receive the stable index. `undefined` values are skipped; trusted constructor
Sequences are not checked.

Local rejection leaves the edit unapplied and throws `SequencerError`. Earlier
completed batch edits remain applied. External rejection ignores the complete
Insertion, packed batch or merged Sequence, including removals and acknowledgements.
Other Gossip entries can still apply. A throwing external predicate also rejects
the input.

Destroying an instance inside a predicate rejects the interrupted operation,
including when a new empty instance reuses its native handle.

Edits completed inside a predicate remain visible to the interrupted edit.
