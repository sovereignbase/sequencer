/** Operation identifiers; preparation and direct exports bypass general dispatch. */
export const Operation = {
  /** Allocate native history and hydrate optional retained state. */
  Project: 0,
  /** Integrate independent validated Gossip entries. */
  Apply: 1,
  /** Consume tuple insertion descriptors returned by the dedicated native export. */
  Insert: 2,
  /** Integrate snapshot Insertions and reported removal frontiers. */
  Merge: 4,
  /** Author masks over an inclusive Projection range. */
  Remove: 5,
  /** Author removal, then positive replacement Frames. */
  Replace: 6,
  /** Exclude an Author from local compaction consensus. */
  Retire: 7,
  /** Export retained coordinates and ordered Footage spans. */
  Sequence: 8,
  /** Release native history; the JavaScript owner clears its bindings. */
  Destroy: 11,
} as const
/** Legal operations on the general dispatch path. */
export type Opcode = (typeof Operation)[keyof typeof Operation]
