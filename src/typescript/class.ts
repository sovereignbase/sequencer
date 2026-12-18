import type {
  Configuration,
  Sequence,
  Footage,
  Editor,
  Frame,
  Strip,
  ProjectionEventMap,
  ProjectionEventListenerFor,
  Mode,
  Attachments,
  AttachmentsParams,
  FrameParams,
  FootageValidator,
} from './types/type.js'
import {
  apply,
  merge,
  group,
  create,
  destroy,
  insert,
  length,
  attachments,
  frame,
  strip,
  sequence,
} from './runtime/client.js'
import { Operation } from './runtime/protocol.js'
import { SequencerError, unknownError } from './errors/class.js'
import {
  generateIdentifier,
  isIdentifier,
  type Identifier,
} from './runtime/identifier.js'
import type { Autonymous } from '@sovereignbase/utils'

/** Visible Projection of a replicated Sequence. */
export class Projection<
  M extends Mode = Mode,
  F extends unknown = unknown,
  A = never,
  K extends Autonymous = string,
> {
  /** Persistent identifier stored at index 0 of Gossip and Sequence. */
  public readonly id: Identifier

  /**  */
  public readonly mode: M

  /** */
  public readonly batchFor?: number

  /** */
  public wasmRef: number

  /** */
  private eventTarget?: EventTarget

  /** */
  public readonly attachmentConfig?: Exclude<
    Configuration<Mode, F, A, K>,
    { mode: 'tuple' } | { mode: 'map' }
  >['attachments']

  /** Validates application values in array mode, or stable indices and values in tuple mode. */
  public readonly isValidFootage?: FootageValidator<M, F, A, K>

  /** Initializes a Projection, optionally hydrating trusted retained state. */
  public constructor(config: Configuration<M, F, A, K>) {
    let wasmRef: number | undefined
    try {
      const { mode, actorID, batchFor, trustedSequence } = config
      if (
        (mode !== 'array' && mode !== 'text' && mode !== 'tuple') ||
        !Number.isInteger(actorID) ||
        actorID < 0 ||
        actorID > 0xffffffff
      )
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          '`mode` must be "array", "text" or "tuple" and `actorID` must be a uint32.'
        )
      this.mode = mode

      if (batchFor && Number.isSafeInteger(batchFor) && batchFor > 0)
        this.batchFor = batchFor

      this.id =
        Array.isArray(trustedSequence) && isIdentifier(trustedSequence[0])
          ? trustedSequence[0]
          : generateIdentifier()

      if (
        'isValidFootage' in config &&
        typeof config.isValidFootage === 'function'
      )
        this.isValidFootage = config.isValidFootage

      if ('attachments' in config) this.attachmentConfig = config.attachments

      this.wasmRef = wasmRef = create(
        this,
        actorID,
        trustedSequence,
        'maxLength' in config ? config.maxLength : undefined
      )
    } catch (cause) {
      if (wasmRef !== undefined) destroy(this)
      throw unknownError(cause, 'constructor')
    }
  }

  /**
   * ██████╗ ███████╗ █████╗ ██████╗
   * ██╔══██╗██╔════╝██╔══██╗██╔══██╗
   * ██████╔╝█████╗  ███████║██║  ██║
   * ██╔══██╗██╔══╝  ██╔══██║██║  ██║
   * ██║  ██║███████╗██║  ██║██████╔╝
   * ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝
   */

  /** Returns the visible length; tuple indices retain their extent after removal. */
  public get length(): number {
    try {
      return length<F, M, A>(this)
    } catch (cause) {
      throw unknownError(cause, 'length')
    }
  }

  /** Reads attachments that fall in an half-open range and returns [inclusiveStart, exclusiveEnd, attachment inclusiveStart, exclusiveEnd, attachment, ...] */
  public attachments(params?: AttachmentsParams): Attachments<A> {
    try {
      if (this.mode === 'tuple')
        throw new SequencerError(
          'CALLER_ERROR',
          '`Projection.attachments(...)` is not supported in tuple mode.'
        )

      let inclusiveStart
      let exclusiveEnd

      if (params) {
        ;({ inclusiveStart, exclusiveEnd } = params)
        if (
          inclusiveStart !== undefined &&
          (!Number.isSafeInteger(inclusiveStart) ||
            inclusiveStart < 0 ||
            inclusiveStart >= this.length)
        )
          throw new SequencerError(
            'CALLER_ERROR',
            '`Projection.attachments(...)` `inclusiveStart` must be a non-negative integer less than or equal to `Projection.length - 1`.'
          )
        if (
          exclusiveEnd !== undefined &&
          (!Number.isSafeInteger(exclusiveEnd) ||
            exclusiveEnd < 0 ||
            exclusiveEnd > this.length)
        )
          throw new SequencerError(
            'CALLER_ERROR',
            '`Projection.attachments(...)` `exclusiveEnd` must be a non-negative integer less than or equal to `Projection.length`'
          )
      }

      return attachments<F, M, A>(this, inclusiveStart, exclusiveEnd)
    } catch (cause) {
      throw unknownError(cause, 'attachments')
    }
  }

  /** Reads a frame, optionally paired with its attachment. */
  public frame<WithAttachment extends boolean = false>(
    params: FrameParams<M, WithAttachment>
  ): Frame<F, A, WithAttachment> {
    try {
      let at
      let withAttachment
      if (params) {
        ;({ at, withAttachment } = params)

        if (
          withAttachment !== undefined &&
          (this.mode === 'tuple' ||
            (withAttachment !== true && withAttachment !== false))
        )
          throw new SequencerError(
            'CALLER_ERROR',
            '`Projection.frame(...)` `withAttachment` must be a boolean and is not supported in tuple mode.'
          )

        if (this.mode === 'map') {
          if (
            at !== undefined &&
            typeof at !== 'string' &&
            (typeof at !== 'number' || !Number.isSafeInteger(at))
          )
            throw new SequencerError(
              'CALLER_ERROR',
              '`at` must be a string or a safe integer in map mode.'
            )
        } else if (
          at !== undefined &&
          (typeof at !== 'number' ||
            !Number.isSafeInteger(at) ||
            at < 0 ||
            at >= this.length)
        )
          throw new SequencerError(
            'CALLER_ERROR',
            '`at` must be a non-negative integer less than Projection.length.'
          )
      }

      return frame<F, M, A, WithAttachment>(this, at ?? 0, withAttachment)
    } catch (cause) {
      throw unknownError(cause, 'frame')
    }
  }

  /** Reads an half-open range, optionally grouped into consecutive attachment segments. */
  public strip<WithAttachments extends boolean = false>(
    inclusiveStart?: number,
    exclusiveEnd?: number,
    withAttachments?: WithAttachments
  ): Strip<F, M, A, WithAttachments> {
    try {
      return strip<F, M, A, WithAttachments>(
        this,
        inclusiveStart,
        exclusiveEnd,
        withAttachments
      )
    } catch (cause) {
      throw unknownError(cause, 'strip')
    }
  }

  /** Exports retained state, compacting fully acknowledged removals in the snapshot. */
  public sequence(): Sequence<F, M, A> {
    try {
      return sequence(this)
    } catch (cause) {
      throw unknownError(cause, 'sequence')
    }
  }

  /**
   * ███████╗██████╗ ██╗████████╗
   * ██╔════╝██╔══██╗██║╚══██╔══╝
   * █████╗  ██║  ██║██║   ██║
   * ██╔══╝  ██║  ██║██║   ██║
   * ███████╗██████╔╝██║   ██║
   * ╚══════╝╚═════╝ ╚═╝   ╚═╝
   */

  /** Authors synchronous edits as one packed Gossip. Completed edits survive callback failure. */
  public group(edit: (editor: Editor<F, A>) => void): void {
    try {
      return void group(this, edit)
    } catch (cause) {
      throw unknownError(cause, 'group')
    }
  }

  /** Inserts Footage at a visible boundary, or writes values at stable tuple indices. */
  public insert(
    footage: Footage<F, M>,
    at: number,
    withAttachment?: M extends 'tuple' ? never : A
  ): void {
    try {
      return void insert(this, footage, at, withAttachment)
    } catch (cause) {
      throw unknownError(cause, 'insert')
    }
  }

  /** Removes an inclusive range. Omitted bounds select the whole Projection. */
  public remove(inclusiveStart?: number, exclusiveEnd?: number): void {
    try {
      return void call(Operation.Remove, this, inclusiveStart, exclusiveEnd)
    } catch (cause) {
      throw unknownError(cause, 'remove')
    }
  }

  /** Replaces an inclusive range. Omitted bounds select the whole Projection. */
  public replace(
    footage: Footage<F, M>,
    inclusiveStart?: number,
    exclusiveEnd?: number,
    attachment?: M extends 'tuple' ? never : A
  ): void {
    try {
      void call(
        Operation.Replace,
        this,
        footage,
        inclusiveStart,
        exclusiveEnd,
        attachment
      )
    } catch (cause) {
      throw unknownError(cause, 'replace')
    }
  }

  /**
   * ██████╗ ███████╗██████╗ ██╗     ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗
   * ██╔══██╗██╔════╝██╔══██╗██║     ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║
   * ██████╔╝█████╗  ██████╔╝██║     ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║
   * ██╔══██╗██╔══╝  ██╔═══╝ ██║     ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║
   * ██║  ██║███████╗██║     ███████╗██║╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║
   * ╚═╝  ╚═╝╚══════╝╚═╝     ╚══════╝╚═╝ ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
   */

  /** Applies valid Gossip entries, rejects malformed or invalid entries without applying them. */
  public apply(gossip: unknown): void {
    try {
      return void apply(this, gossip)
    } catch (cause) {
      throw unknownError(cause, 'apply')
    }
  }

  /** Merges a whole Sequence, or returns undefined without changes when validation fails. */
  public merge(sequence: unknown): void {
    try {
      return void merge(this, sequence)
    } catch (cause) {
      throw unknownError(cause, 'merge')
    }
  }

  /**
   * ██╗     ██╗███████╗███████╗ ██████╗██╗   ██╗ ██████╗██╗     ███████╗
   * ██║     ██║██╔════╝██╔════╝██╔════╝╚██╗ ██╔╝██╔════╝██║     ██╔════╝
   * ██║     ██║█████╗  █████╗  ██║      ╚████╔╝ ██║     ██║     █████╗
   * ██║     ██║██╔══╝  ██╔══╝  ██║       ╚██╔╝  ██║     ██║     ██╔══╝
   * ███████╗██║██║     ███████╗╚██████╗   ██║   ╚██████╗███████╗███████╗
   * ╚══════╝╚═╝╚═╝     ╚══════╝ ╚═════╝   ╚═╝    ╚═════╝╚══════╝╚══════╝
   */

  /** Releases this Projection. Repeated calls have no effect. */
  public destroy(): void {
    try {
      if (this.wasmRef < 0) return
      void destroy(this)
      this.wasmRef = -1
      delete this.eventTarget
    } catch (cause) {
      throw unknownError(cause, 'destroy')
    }
  }

  /** Retires an Actor from future compaction requirements. */
  public retire(actorID: number): void {
    try {
      return void call(Operation.Retire, this, actorID)
    } catch (cause) {
      throw unknownError(cause, 'retire')
    }
  }

  /**
   * ███████╗██╗   ██╗███████╗███╗   ██╗████████╗   ████████╗ █████╗ ██████╗  ██████╗ ███████╗████████╗
   * ██╔════╝██║   ██║██╔════╝████╗  ██║╚══██╔══╝   ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝ ██╔════╝╚══██╔══╝
   * █████╗  ██║   ██║█████╗  ██╔██╗ ██║   ██║         ██║   ███████║██████╔╝██║  ███╗█████╗     ██║
   * ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║   ██║         ██║   ██╔══██║██╔══██╗██║   ██║██╔══╝     ██║
   * ███████╗ ╚████╔╝ ███████╗██║ ╚████║   ██║         ██║   ██║  ██║██║  ██║╚██████╔╝███████╗   ██║
   * ╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝   ╚═╝         ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝
   */

  /**
   * Registers a listener for a Projection event.
   *
   * @param type Event name.
   * @param listener Callback or listener object. Null is ignored.
   * @param options Event listener options or capture flag.
   */
  public addEventListener<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    listener: ProjectionEventListenerFor<F, M, A, K> | null,
    options?: boolean | AddEventListenerOptions
  ): void {
    try {
      if (typeof listener !== 'function') return

      void (this.eventTarget ??= new EventTarget()).addEventListener(
        type,
        listener as EventListenerOrEventListenerObject,
        options
      )
    } catch (cause) {
      throw unknownError(cause, 'addEventListener')
    }
  }

  /**
   * Removes a registered Projection event listener.
   *
   * @param type Event name.
   * @param listener Previously registered callback or listener object.
   * @param options Matching capture flag or event listener options.
   */
  public removeEventListener<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    listener: ProjectionEventListenerFor<F, M, A, K> | null,
    options?: boolean | EventListenerOptions
  ): void {
    try {
      if (typeof listener !== 'function') return

      void this.eventTarget?.removeEventListener(
        type,
        listener as EventListenerOrEventListenerObject | null,
        options
      )
    } catch (cause) {
      throw unknownError(cause, 'removeEventListener')
    }
  }

  /**
   * Synchronously dispatches a Projection event to registered listeners.
   *
   * @param type Event name.
   * @param detail Event payload exposed through event.detail.
   */
  public dispatchEvent<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    detail: ProjectionEventMap<F, M, A>[K]
  ): void {
    try {
      if (!this.eventTarget) return

      const event = new Event(type) as Event & {
        detail: ProjectionEventMap<F, M, A>[K]
      }

      event.detail = detail
      void this.eventTarget.dispatchEvent(event)
    } catch (cause) {
      throw unknownError(cause, 'dispatchEvent')
    }
  }
}

export type * from './types/type.js'
export { SequencerError, type SequencerErrorCode } from './errors/class.js'

new Projection({ mode: 'tuple', actorID: 0 }).frame({ at: 0 })
