import type { Footage } from './data.js'
import type { Projection } from '../class.js'
import type { Autonymous } from '@sovereignbase/utils'
import type { ShortIdentifier } from '../runtime/identifier.js'

/** Validates incoming Footage at a stable key. */
export type MapFootageValidator<K extends Autonymous, F> = (
  key: K,
  footage: unknown,
  projection: Projection<'map', F, never, K>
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

/** Validates incoming Text Footage after its string type has been checked. */
export type TextFootageValidator<F, A> = (
  footage: string,
  projection: Projection<'text', F, A>
) => boolean
//

export type FootageValidator<M extends Mode, F, A, K extends Autonymous> = {
  map: MapFootageValidator<K, F>
  list: ListFootageValidator<F, A>
  tuple: TupleFootageValidator<F>
  text: TextFootageValidator<F, A>
  value: ValueFootageValidator<F>
}[M]

/** Validates incoming Attachment data. */
export type AttachmentValidator<F, A> = (
  attachment: unknown,
  projection: Projection<Mode, F, A>
) => attachment is A
//

/**
 * ██████╗  █████╗ ██████╗  █████╗ ███╗   ███╗███████╗████████╗███████╗██████╗ ███████╗
 * ██╔══██╗██╔══██╗██╔══██╗██╔══██╗████╗ ████║██╔════╝╚══██╔══╝██╔════╝██╔══██╗██╔════╝
 * ██████╔╝███████║██████╔╝███████║██╔████╔██║█████╗     ██║   █████╗  ██████╔╝███████╗
 * ██╔═══╝ ██╔══██║██╔══██╗██╔══██║██║╚██╔╝██║██╔══╝     ██║   ██╔══╝  ██╔══██╗╚════██║
 * ██║     ██║  ██║██║  ██║██║  ██║██║ ╚═╝ ██║███████╗   ██║   ███████╗██║  ██║███████║
 * ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚══════╝
 */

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
      /** Projects a dynamic Map of key-value pairs. */
      mode: 'map'

      /** Identifies the local author. */
      authorID: ShortIdentifier

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Validates Map keys. */
      attachments?: {
        validator?: (
          key: unknown,
          projection: Projection<'map', F, never, K>
        ) => key is K
      }

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
  | {
      /** Projects a dynamic list of values. */
      mode: 'list'

      /** Identifies the local author. */
      authorID: ShortIdentifier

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

      /** Identifies the local author. */
      authorID: ShortIdentifier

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

      /** Identifies the local author. */
      authorID: ShortIdentifier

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

      /** Identifies the local author. */
      authorID: ShortIdentifier

      /** Trusted sequence used to initialize the projection. */
      trustedSequence?: unknown

      /** Collects Gossip for this many milliseconds after the first edit.*/
      batchFor?: number
    }
)

//

/** Supported projection modes. */
export type Mode = 'map' | 'list' | 'text' | 'tuple' | 'value'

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
  at?: M extends 'map' ? K : M extends 'value' ? 0 : number
  withAttachment?: WithAttachment
} & (M extends 'tuple' | 'value'
  ? true extends WithAttachment
    ? never
    : { withAttachment?: never }
  : true extends WithAttachment
    ? { withAttachment: WithAttachment }
    : unknown)

/** */
export type FootageParams<
  M extends Mode,
  WithAttachments extends boolean = false,
> = {
  inclusiveStart?: M extends 'map' | 'value' ? never : number
  exclusiveEnd?: M extends 'map' | 'value' ? never : number
  withAttachments?: M extends 'tuple' | 'value' ? never : WithAttachments
}

/** */
export type InsertParams<
  M extends Mode,
  F,
  A = never,
  K extends Autonymous = Autonymous,
> = {
  value: Footage<F, M>
  at?: M extends 'map' ? K : M extends 'value' ? never : number
  attachment?: M extends 'tuple' | 'map' | 'value' ? never : A
}

/** */
export type RemoveParams<M extends Mode, K extends Autonymous = Autonymous> = {
  start?: M extends 'map' ? K : M extends 'value' ? never : number
  end?: M extends 'map' | 'value' ? never : number
}

/** */
export type ReplaceParams<
  M extends Mode,
  F,
  A = never,
  K extends Autonymous = Autonymous,
> = {
  value: Footage<F, M>
  start?: M extends 'map' ? K : M extends 'value' ? never : number
  end?: M extends 'map' | 'value' ? never : number
  attachment?: M extends 'map' | 'tuple' | 'value' ? never : A
}
