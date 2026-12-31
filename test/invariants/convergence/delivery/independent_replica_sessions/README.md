# Independent replica Sessions

Two tabs open the same Sequence and use independent increasing and reducing
Session clocks. They exchange offline edits, then make more concurrent edits.
A third replica receives the same Gossip in reverse order. All replicas must
converge without colliding operation identities or clocks.
