import { Projection } from '../class.js'
import type { DeepReadonly, Autonymous } from '@sovereignbase/utils'

/** */

/** Validates incoming Footage at a stable key. */
export type DictFootageValidator<K extends Autonymous, F> = (
  key: K,
  footage: unknown,
  projection: Projection<'dict', F, never, K>
) => footage is F
//

/** Validates an incoming List value. */
export type ListFootageValidator<F, A> = (
  footage: unknown,
  projection: Projection<'list', F, A>
) => footage is F
//

/** Validates incoming Footage at a stable index. */
export type TupleFootageValidator<F> = (
  index: number,
  footage: unknown,
  projection: Projection<'tuple', F>
) => footage is F
//

/** Validates incoming Value Footage. */
export type ValueFootageValidator<F> = (
  footage: unknown,
  projection: Projection<'value', F>
) => footage is F
//

export type FootageValidator<M extends Mode, F, A, K extends Autonymous> = {
  dict: DictFootageValidator<K, F>
  list: ListFootageValidator<F, A>
  tuple: TupleFootageValidator<F>
  text: never
  value: ValueFootageValidator<F>
}[M]

/** Validates incoming Attachment data. */
export type AttachmentValidator<F, A> = (
  attachment: unknown,
  projection: Projection<Mode, F, A>
) => attachment is A
//

/**
 * Projection configuration.
 *
 * @typeParam F - Footage value type.
 * @typeParam A - Attachment value type.
 */
export type Configuration<
  M extends Mode,
  F,
  A = never,
  K extends Autonymous = Autonymous,
> = {
  mode: M

  /** Validates incoming Footage according to the projection mode. */
  isValidFootage?: FootageValidator<M, F, A, K>
} & (
  | {
      /** Projects a dynamic dictionary of key-value pairs. */
      mode: 'dict'

      /** Validates dictionary keys. */
      attachments?: {
        validator?: (
          key: unknown,
          projection: Projection<'dict', F, never, K>
        ) => key is K
      }

      /** Identifies the local actor. */
      actorID: number

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
  | {
      /** Projects a dynamic list of values. */
      mode: 'list'

      /** Identifies the local actor. */
      actorID: number

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Enables attachments and configures their behavior. */
      attachments?: {
        /**
         * Inherits the attachment of the preceding Frame,
         * or the first Frame when inserting at index 0.
         */
        inheritance?: boolean

        /** Validates incoming attachment shape. */
        validator?: AttachmentValidator<F, A>
      }

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
  | {
      /** Projects a dynamic text document. */
      mode: 'text'

      /** Identifies the local actor. */
      actorID: number

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Enables attachments and configures their behavior. */
      attachments?: {
        /**
         * Inherits the attachment of the preceding Frame,
         * or the first Frame when inserting at index 0.
         */
        inheritance?: boolean

        /** Validates incoming attachment shape. */
        validator?: AttachmentValidator<F, A>
      }

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
  | {
      /** Projects independently resolved values at stable indices. */
      mode: 'tuple'

      /** Identifies the local actor. */
      actorID: number

      /** Maximum tuple length. Omit to allow dynamic growth. */
      maxLength?: number

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
  | {
      /** Projects independently resolved value. */
      mode: 'value'

      /** Identifies the local actor. */
      actorID: number

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
)

//

/** Supported projection modes. */
export type Mode = 'dict' | 'list' | 'text' | 'tuple' | 'value'

/**
 * ██████╗  █████╗ ██████╗  █████╗ ███╗   ███╗███████╗████████╗███████╗██████╗ ███████╗
 * ██╔══██╗██╔══██╗██╔══██╗██╔══██╗████╗ ████║██╔════╝╚══██╔══╝██╔════╝██╔══██╗██╔════╝
 * ██████╔╝███████║██████╔╝███████║██╔████╔██║█████╗     ██║   █████╗  ██████╔╝███████╗
 * ██╔═══╝ ██╔══██║██╔══██╗██╔══██║██║╚██╔╝██║██╔══╝     ██║   ██╔══╝  ██╔══██╗╚════██║
 * ██║     ██║  ██║██║  ██║██║  ██║██║ ╚═╝ ██║███████╗   ██║   ███████╗██║  ██║███████║
 * ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚══════╝
 */

/** */
export type AttachmentsParams = {
  inclusiveStart?: number
  exclusiveEnd?: number
}

/** */
export type FrameParams<
  M extends Mode,
  WithAttachment extends boolean = false,
  K extends Autonymous = Autonymous,
> = {
  at?: M extends 'dict' ? K : M extends 'value' ? 0 : number
  withAttachment?: WithAttachment
} & (M extends 'tuple' | 'value'
  ? true extends WithAttachment
    ? never
    : { withAttachment?: never }
  : true extends WithAttachment
    ? { withAttachment: WithAttachment }
    : unknown)

/**
 * ██████╗ ███████╗ █████╗ ██████╗
 * ██╔══██╗██╔════╝██╔══██╗██╔══██╗
 * ██████╔╝█████╗  ███████║██║  ██║
 * ██╔══██╗██╔══╝  ██╔══██║██║  ██║
 * ██║  ██║███████╗██║  ██║██████╔╝
 * ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝
 */

/** Scalar read, the tuple is returned only when attachments are requested. */
export type Frame<
  T,
  A = never,
  WithAttachments extends boolean = false,
  M extends Mode = 'list',
  K extends Autonymous = Autonymous,
> = WithAttachments extends true
  ? M extends 'dict'
    ? readonly [key: K, value: T | undefined]
    : readonly [
        value: M extends 'text' ? string | undefined : T | undefined,
        attachment?: A,
      ]
  : M extends 'text'
    ? string | undefined
    : T | undefined
//

/** Range read; requested segments pair consecutive values with their shared attachment. */
export type FootageResult<
  T,
  M extends Mode = 'list',
  A = never,
  WithAttachments extends boolean = false,
  K extends Autonymous = Autonymous,
> = M extends 'value'
  ? T | undefined
  : M extends 'dict'
    ? WithAttachments extends true
      ? ReadonlyArray<readonly [key: K, value: T]>
      : Array<T>
    : WithAttachments extends true
      ? ReadonlyArray<
          readonly [
            values: M extends 'text' ? string : Array<T | undefined>,
            attachment?: A,
          ]
        >
      : M extends 'text'
        ? string
        : Array<T | undefined>
//

/** Attachments covering a half-open range of frames. [inclusiveStart, exclusiveEnd, attachment inclusiveStart, exclusiveEnd, attachment, ...]*/
export type Attachments<
  A,
  M extends Mode = 'list',
  K extends Autonymous = Autonymous,
> = M extends 'dict'
  ? ReadonlyArray<K>
  : M extends 'tuple' | 'value'
    ? never
    : ReadonlyArray<number | A>

/**
 * ███████╗██████╗ ██╗████████╗
 * ██╔════╝██╔══██╗██║╚══██╔══╝
 * █████╗  ██║  ██║██║   ██║
 * ██╔══╝  ██║  ██║██║   ██║
 * ███████╗██████╔╝██║   ██║
 * ╚══════╝╚═════╝ ╚═╝   ╚═╝
 */

/**
 * Changes applied in order to reproduce the visible effect on a Projection.
 *
 * In list and text modes, each entry removes the range from
 * inclusiveStart to exclusiveEnd and inserts Footage at inclusiveStart.
 * Attachments apply to the inserted Footage.
 *
 * In tuple mode, each entry assigns a value at a stable index.
 * Removed values become undefined without shifting other indices.
 *
 * In Dict mode, [key, value] writes a key and [key] removes it.
 * In Value mode, Change is the resolved value; undefined clears it.
 */
export type Change<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = M extends 'value'
  ? F | undefined
  : ReadonlyArray<
      M extends 'dict'
        ? DeepReadonly<
            [
              /** Stable key of the affected value. */
              key: K,

              /** Resolved value, or undefined if no value remains. */
              value?: F,
            ]
          >
        : M extends 'tuple'
          ? DeepReadonly<
              [
                /** Stable index of the affected value. */
                index: number,

                /** Resolved value, or undefined if no value remains. */
                value?: F,
              ]
            >
          : DeepReadonly<
              [
                /** First affected position. */
                inclusiveStart: number,

                /** Exclusive removal boundary. Equal to inclusiveStart for pure insertions. */
                exclusiveEnd: number,

                /** Inserted Footage. Omitted for pure removals. */
                footage?: Footage<F, M>,

                /** Attachment associated with the inserted Footage. */
                ...attachment: [A] extends [never] ? [] : [attachment?: A],
              ]
            >
    >
//

/** Local edits collected by `Projection.group()`. */
export type Editor<
  T,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Pick<Projection<M, T, A, K>, 'insert' | 'remove' | 'replace'>

/**
 * ██████╗ ███████╗██████╗ ██╗     ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗
 * ██╔══██╗██╔════╝██╔══██╗██║     ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║
 * ██████╔╝█████╗  ██████╔╝██║     ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║
 * ██╔══██╗██╔══╝  ██╔═══╝ ██║     ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║
 * ██║  ██║███████╗██║     ███████╗██║╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║
 * ╚═╝  ╚═╝╚══════╝╚═╝     ╚══════╝╚═╝ ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
 */

/**
 * Binary-encoded instructions for projecting Footage and Attachments.
 *
 * Each Insertion is described by six 32-bit coordinates:
 *
 * [anchorSession, anchorStart, anchorDiff,
 *  insertionSession, insertionStart, insertionDiff]
 *
 * Anchor:
 * - session and start identify an existing Insertion.
 * - diff identifies a logical point within that Insertion.
 *
 * Insertion:
 * - session and start identify this Insertion.
 * - positive diff adds Frames.
 * - negative diff masks original Frames.
 *
 * In tuple mode, anchorDiff represents the stable index
 * and insertionDiff is either 1 or -1.
 */
export type Cues = Uint8Array

//

/**
 * Footage representation determined by the projection mode.
 *
 * - Text: UTF-16 code units represented as a string.
 * - List and tuple: application-defined values.
 * - Dict and Value: a single application-defined value.
 *
 * Missing values are represented by NUL in text mode
 * and undefined in list and tuple modes.
 */
export type Footage<F, M extends Mode> = M extends 'value'
  ? F | undefined
  : M extends 'dict'
    ? F
    : M extends 'text'
      ? string
      : ReadonlyArray<F | undefined>
//

/**
 * An entry in the Sequence that adds or hides Frames.
 *
 * An Insertion consists of Cues and optional Footage and Attachment data.
 *
 * Positive Insertions add Frames. If Footage is omitted, the added
 * Frames represent undefined values (NUL in text mode).
 *
 * Negative Insertions mask existing Frames without adding Footage.
 *
 * List and text Insertions may carry attachments; Dict Insertions carry keys.
 */
export type Insertion<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Anchor, insertion identity and signed Frame effect. */
    cues: Cues,

    /** Footage in original Frame order. */
    footage?: M extends 'dict' | 'value' ? F | ReadonlyArray<F> : Footage<F, M>,

    ...attachments: M extends 'dict'
      ? [key?: K | ReadonlyArray<K>]
      : M extends 'tuple' | 'value'
        ? []
        : [A] extends [never]
          ? []
          : [attachment?: A],
  ]
>
//

/**
 * Describes an Actor's acknowledgement frontier.
 *
 * [actorID, sessionID, sessionEnd, ...]
 *
 * Each sessionID and sessionEnd pair describes a removal frontier.
 * Compaction requires matching complete Session frontiers across all active Actors.
 * The application should deliver pending history before acknowledging a frontier.
 */
export type Acknowledgement = Uint8Array
//

/**
 * Insertions and Acknowledgements exchanged between replicas.
 * Multiple Insertions may be packed into a single entry.
 * Entries may be delivered more than once or out of causal order.
 */
export type Gossip<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Identifier. (16 cryptographically random bytes encoded as unpadded Base64URL.) */
    id: Base64URLString,

    ...entries: Array<Acknowledgement | Insertion<F, M, A, K>>,
  ]
>
//

/**
 * Serializable state used to initialize or synchronize a Projection.
 *
 * Cues describe how to project Footage and Attachments and what
 * can be compacted based on Acknowledgements.
 *
 * Footage is stored in the same order as its projection cues,
 * not in visible Projection order.
 * Each positive Insertion references a consecutive span of Footage
 * according to its insertionDiff.
 *
 * Attachments are stored separately and associated with Footage
 * through Cues.
 *
 * Compaction discards fully acknowledged removals, the Footage
 * they hide and redundant metadata while preserving Actor membership.
 * Insertion coordinates may be adjusted to preserve the Projection.
 *
 * Compaction affects only the exported Sequence and does not
 * modify the runtime Projection.
 *
 * In tuple mode, Cues also retain the tuple configuration
 * and length. Indices remain unchanged during compaction.
 *
 * @typeParam F - Footage value type.
 * @typeParam M - Projection mode.
 * @typeParam A - Attachment value type.
 */
export type Sequence<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Identifier. (16 cryptographically random bytes encoded as unpadded Base64URL.) */
    id: Base64URLString,

    /** Instructions for projecting Footage and Attachments. */
    cues: Cues,

    /** Retained Footage in Cue order. */
    footage: M extends 'dict'
      ? ReadonlyArray<F>
      : M extends 'value'
        ? F | ReadonlyArray<F> | undefined
        : Footage<F, M>,

    ...attachments: M extends 'dict'
      ? [keys: ReadonlyArray<K>]
      : M extends 'tuple' | 'value'
        ? []
        : [A] extends [never]
          ? []
          : [attachments?: ReadonlyArray<A>],
  ]
>

/**
 * ███████╗██╗   ██╗███████╗███╗   ██╗████████╗   ████████╗ █████╗ ██████╗  ██████╗ ███████╗████████╗
 * ██╔════╝██║   ██║██╔════╝████╗  ██║╚══██╔══╝   ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝ ██╔════╝╚══██╔══╝
 * █████╗  ██║   ██║█████╗  ██╔██╗ ██║   ██║         ██║   ███████║██████╔╝██║  ███╗█████╗     ██║
 * ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║   ██║         ██║   ██╔══██║██╔══██╗██║   ██║██╔══╝     ██║
 * ███████╗ ╚████╔╝ ███████╗██║ ╚████║   ██║         ██║   ██║  ██║██║  ██║╚██████╔╝███████╗   ██║
 * ╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝   ╚═╝         ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝
 */

/** Maps Projection event names to their detail payloads. */
export type ProjectionEventMap<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = {
  /** Changes to the visible Projection. */
  change: Change<F, M, A, K>

  /** Insertions and Acknowledgements to be shared with replicas. */
  gossip: Gossip<F, M, A, K>

  /** Exported state of the Projection. */
  sequence: Sequence<F, M, A, K>

  /** Reference to an object that failed validation. Compare it against sender objects with a known sender identity and take appropriate action. */
  violation: unknown
}
//

/** A Projection event carrying a typed detail payload. */
export type ProjectionEvent<T> = Event & {
  readonly detail: T
}
//

/** A callback or listener object for a Projection event. */
export type ProjectionEventListener<
  F,
  M extends Mode,
  A,
  K extends keyof ProjectionEventMap<F, M, A>,
  Key extends Autonymous = Autonymous,
> =
  | ((event: ProjectionEvent<ProjectionEventMap<F, M, A, Key>[K]>) => void)
  | {
      handleEvent(
        event: ProjectionEvent<ProjectionEventMap<F, M, A, Key>[K]>
      ): void
    }
//

/** Resolves an event name to its typed listener, with a DOM listener fallback. */
export type ProjectionEventListenerFor<
  F,
  M extends Mode,
  A,
  K extends string,
  Key extends Autonymous = Autonymous,
> = K extends keyof ProjectionEventMap<F, M, A>
  ? ProjectionEventListener<F, M, A, K, Key>
  : EventListenerOrEventListenerObject
