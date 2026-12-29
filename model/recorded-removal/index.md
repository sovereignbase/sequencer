[← Return](../README.md)

# What is a recorded removal?

A recorded removal is an insertion with a reducing effect that marks
previously observed sequence members as inactive.

Each reducing insertion has its own stable identity and encodes the
logical position and extent of the removal through its anchor and effect.

Removed members remain part of the causal history and may continue to
serve as anchors for other insertions.

Overlapping removals do not reduce the same member more than once.
Concurrent insertions remain unaffected by removals that did not
observe them.
