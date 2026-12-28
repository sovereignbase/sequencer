import type { Sequence } from './types/data.js'

import type {
  Editor,
  Attachments,
  FrameResult,
  FootageResult,
  ProjectionEventMap,
  ProjectionEventListenerFor,
} from './types/runtime.js'

import type {
  Mode,
  Configuration,
  FootageValidator,
  AttachmentsParams,
  FrameParams,
  FootageParams,
  InsertParams,
  RemoveParams,
  ReplaceParams,
} from './types/parameters.js'

import {
  apply,
  merge,
  group,
  remove,
  replace,
  retire,
  project,
  destroy,
  insert,
  length,
  attachments,
  frame,
  footage,
  sequence,
} from './runtime/client.js'
import { SequencerError, unknownError } from './errors/class.js'
import {
  generateIdentifier,
  isIdentifier,
  type Identifier,
} from './runtime/identifier.js'
import type { Autonymous } from '@sovereignbase/utils'

/**
 * ██████╗ ██████╗  ██████╗      ██╗███████╗ ██████╗████████╗██╗ ██████╗ ███╗   ██╗
 * ██╔══██╗██╔══██╗██╔═══██╗     ██║██╔════╝██╔════╝╚══██╔══╝██║██╔═══██╗████╗  ██║
 * ██████╔╝██████╔╝██║   ██║     ██║█████╗  ██║        ██║   ██║██║   ██║██╔██╗ ██║
 * ██╔═══╝ ██╔══██╗██║   ██║██   ██║██╔══╝  ██║        ██║   ██║██║   ██║██║╚██╗██║
 * ██║     ██║  ██║╚██████╔╝╚█████╔╝███████╗╚██████╗   ██║   ██║╚██████╔╝██║ ╚████║
 * ╚═╝     ╚═╝  ╚═╝ ╚═════╝  ╚════╝ ╚══════╝ ╚═════╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
 */

/** Visible Projection of a replicated Sequence. */
export class Projection<
  M extends Mode = Mode,
  F extends unknown = unknown,
  A = never,
  K extends Autonymous = Autonymous,
> {
  /** Persistent identifier stored at index 0 of Gossip and Sequence. */
  public readonly id: Identifier

  /**  */
  public readonly mode: M

  /** */
  public readonly batchFor?: number

  /** */
  public wasmRef = -1

  public readonly maxLength?: number

  /** */
  public eventTarget?: EventTarget

  /** */
  public readonly isValidAttachment?: NonNullable<
    Exclude<
      Configuration<Mode, F, A, K>,
      { mode: 'tuple' | 'value' }
    >['attachments']
  >['validator']

  /** Validates application values using the configured mode signature. */
  public readonly isValidFootage?: FootageValidator<M, F, A, K>

  /** Initializes a Projection, optionally hydrating trusted retained state. */
  public constructor(config: Configuration<M, F, A, K>) {
    try {
      if (
        !config ||
        !['map', 'list', 'text', 'tuple', 'value'].includes(config.mode) ||
        !Number.isInteger(config.actorID) ||
        config.actorID < 0 ||
        config.actorID > 0xffffffff
      )
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          'A supported mode and a uint32 actorID are required.'
        )
      const { mode, actorID, batchFor, trustedSequence } = config
      if (
        batchFor !== undefined &&
        (!Number.isSafeInteger(batchFor) || batchFor <= 0)
      )
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          'batchFor must be a positive integer.'
        )
      if (
        config.isValidFootage !== undefined &&
        typeof config.isValidFootage !== 'function'
      )
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          'isValidFootage must be a function.'
        )
      if (mode === 'text' && config.isValidFootage !== undefined)
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          'Text Footage is validated as a string.'
        )
      this.mode = mode
      this.batchFor = batchFor
      this.isValidFootage = config.isValidFootage
      if ('maxLength' in config) {
        if (
          config.maxLength !== undefined &&
          (!Number.isInteger(config.maxLength) ||
            config.maxLength < 0 ||
            config.maxLength >= 0xffffffff)
        )
          throw new SequencerError(
            'INVALID_CONFIGURATION',
            'maxLength must be a non-negative uint32 below UINT32_MAX.'
          )
        this.maxLength = config.maxLength
      }
      if ('attachments' in config && config.attachments !== undefined) {
        if (mode === 'tuple' || mode === 'value')
          throw new SequencerError(
            'INVALID_CONFIGURATION',
            'This mode does not support attachments.'
          )
        const options = config.attachments
        if (
          !options ||
          typeof options !== 'object' ||
          (options.validator !== undefined &&
            typeof options.validator !== 'function') ||
          ('inheritance' in options &&
            options.inheritance !== undefined &&
            typeof options.inheritance !== 'boolean')
        )
          throw new SequencerError(
            'INVALID_CONFIGURATION',
            'Invalid attachment configuration.'
          )
        this.isValidAttachment = options.validator
      }
      this.id =
        Array.isArray(trustedSequence) && isIdentifier(trustedSequence[0])
          ? trustedSequence[0]
          : generateIdentifier()
      this.wasmRef = project(
        this,
        actorID,
        trustedSequence,
        'attachments' in config ? config.attachments : undefined
      )
    } catch (cause) {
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
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      return length(this)
    } catch (cause) {
      throw unknownError(cause, 'length')
    }
  }

  /** Returns map keys or flat [inclusiveStart, exclusiveEnd, attachment, ...] ranges. */
  public attachments(
    params?: M extends 'map' ? never : AttachmentsParams
  ): Attachments<A, M, K> {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      if (this.mode === 'tuple' || this.mode === 'value')
        throw new SequencerError(
          'CALLER_ERROR',
          'attachments() is not supported in this mode.'
        )
      const { inclusiveStart, exclusiveEnd } = params ?? {}
      if (this.mode === 'map') {
        if (inclusiveStart !== undefined || exclusiveEnd !== undefined)
          throw new SequencerError(
            'CALLER_ERROR',
            'Map keys do not have range positions.'
          )
      } else void this.assertRange(inclusiveStart, exclusiveEnd)
      return attachments(
        this,
        inclusiveStart,
        exclusiveEnd
      ) as unknown as Attachments<A, M, K>
    } catch (cause) {
      throw unknownError(cause, 'attachments')
    }
  }

  /** Reads a frame, optionally paired with its attachment. */
  public frame<WithAttachment extends boolean = false>(
    params?: FrameParams<M, WithAttachment, K>
  ): FrameResult<F, A, WithAttachment, M, K> {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      const { at, withAttachment } = params ?? {}
      if (
        withAttachment !== undefined &&
        (this.mode === 'tuple' ||
          this.mode === 'value' ||
          typeof withAttachment !== 'boolean')
      )
        throw new SequencerError(
          'CALLER_ERROR',
          'withAttachment must be a boolean and is not supported in tuple or value mode.'
        )
      if (this.mode === 'map') {
        if (at !== undefined) void this.assertKey(at)
      } else if (
        at !== undefined &&
        (typeof at !== 'number' ||
          !Number.isSafeInteger(at) ||
          at < 0 ||
          (this.mode === 'value' ? at !== 0 : at >= this.length))
      )
        throw new SequencerError(
          'CALLER_ERROR',
          'at must be a non-negative index within the Projection.'
        )
      return frame(this, at ?? 0, withAttachment) as FrameResult<
        F,
        A,
        WithAttachment,
        M,
        K
      >
    } catch (cause) {
      throw unknownError(cause, 'frame')
    }
  }

  /** Reads Footage, optionally paired with its attachments. */
  public footage<WithAttachments extends boolean = false>(
    params?: FootageParams<M, WithAttachments>
  ): FootageResult<F, M, A, WithAttachments, K> {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      const { inclusiveStart, exclusiveEnd, withAttachments } = params ?? {}
      if (
        withAttachments !== undefined &&
        (this.mode === 'tuple' ||
          this.mode === 'value' ||
          typeof withAttachments !== 'boolean')
      )
        throw new SequencerError(
          'CALLER_ERROR',
          'withAttachments is not supported in this mode or is not a boolean.'
        )
      if (this.mode === 'map' || this.mode === 'value') {
        if (inclusiveStart !== undefined || exclusiveEnd !== undefined)
          throw new SequencerError(
            'CALLER_ERROR',
            'Ranges are not supported in this mode.'
          )
      } else void this.assertRange(inclusiveStart, exclusiveEnd)
      return footage(
        this,
        inclusiveStart,
        exclusiveEnd,
        withAttachments
      ) as FootageResult<F, M, A, WithAttachments, K>
    } catch (cause) {
      throw unknownError(cause, 'footage')
    }
  }

  /** Exports retained state, compacting fully acknowledged removals in the snapshot. */
  public sequence(): Sequence<F, M, A, K> {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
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
  public group(edits: (editor: Editor<F, M, A, K>) => void): void {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      if (typeof edits !== 'function')
        throw new SequencerError('CALLER_ERROR', 'group() requires a function.')
      void group(this, edits)
    } catch (cause) {
      throw unknownError(cause, 'group')
    }
  }

  /** Inserts Footage at a visible boundary, or writes values at stable tuple indices. */
  public insert(params: InsertParams<M, F, A, K>): void {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      const { value, at, attachment } = params
      if (this.mode === 'map') void this.assertKey(at)
      else if (this.mode === 'value') {
        if (at !== undefined)
          throw new SequencerError(
            'CALLER_ERROR',
            'value mode has no insertion position.'
          )
      } else if (
        typeof at !== 'number' ||
        !Number.isInteger(at) ||
        at < 0 ||
        at >= 0xffffffff ||
        (this.mode === 'tuple'
          ? this.maxLength !== undefined &&
            at + (Array.isArray(value) ? value.length : 0) > this.maxLength
          : at > this.length)
      )
        throw new SequencerError('CALLER_ERROR', 'Invalid insertion position.')
      void this.assertFootage(value, at ?? 0, attachment)
      void insert(this, value, at ?? 0, attachment)
    } catch (cause) {
      throw unknownError(cause, 'insert')
    }
  }

  /** Removes a half-open range, a map key, or the current value. */
  public remove(params?: RemoveParams<M, K>): void {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      const { start, end } = params ?? {}
      if (this.mode === 'map') {
        if (end !== undefined)
          throw new SequencerError(
            'CALLER_ERROR',
            'Map keys do not have range ends.'
          )
        if (start !== undefined) void this.assertKey(start)
      } else if (this.mode === 'value') {
        if (start !== undefined || end !== undefined)
          throw new SequencerError('CALLER_ERROR', 'value mode has no range.')
      } else void this.assertRange(start, end)
      void remove(this, start, end)
    } catch (cause) {
      throw unknownError(cause, 'remove')
    }
  }

  /** Replaces a half-open range, a mapionary key, or the current value. */
  public replace(params: ReplaceParams<M, F, A, K>): void {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      const { value, start, end, attachment } = params
      if (this.mode === 'map') {
        if (end !== undefined)
          throw new SequencerError(
            'CALLER_ERROR',
            'Map keys do not have range ends.'
          )
        void this.assertKey(start)
      } else if (this.mode === 'value') {
        if (start !== undefined || end !== undefined)
          throw new SequencerError('CALLER_ERROR', 'value mode has no range.')
      } else void this.assertRange(start, end)
      void this.assertFootage(value, start ?? 0, attachment)
      if (
        this.mode === 'tuple' &&
        this.maxLength !== undefined &&
        ((start as number | undefined) ?? 0) +
          (value as readonly unknown[]).length >
          this.maxLength
      )
        throw new SequencerError(
          'CALLER_ERROR',
          'Replacement exceeds maxLength.'
        )
      void replace(this, value, start, end, attachment)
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

  /** Merges a validated Sequence; invalid input emits a violation without changing state. */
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
      delete this.eventTarget
    } catch (cause) {
      throw unknownError(cause, 'destroy')
    }
  }

  /** Retires an Actor from future compaction requirements. */
  public retire(actorID: number): void {
    try {
      if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
      if (!Number.isInteger(actorID) || actorID < 0 || actorID > 0xffffffff)
        throw new SequencerError('CALLER_ERROR', 'actorID must be a uint32.')
      void retire(this, actorID)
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
  public addEventListener<E extends keyof ProjectionEventMap<F, M, A, K>>(
    type: E,
    listener: ProjectionEventListenerFor<F, M, A, E, K> | null,
    options?: boolean | AddEventListenerOptions
  ): void {
    try {
      if (!listener) return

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
  public removeEventListener<E extends keyof ProjectionEventMap<F, M, A, K>>(
    type: E,
    listener: ProjectionEventListenerFor<F, M, A, E, K> | null,
    options?: boolean | EventListenerOptions
  ): void {
    try {
      if (!listener) return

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
  public dispatchEvent<E extends keyof ProjectionEventMap<F, M, A, K>>(
    type: E,
    detail: ProjectionEventMap<F, M, A, K>[E]
  ): void {
    try {
      if (!this.eventTarget) return

      const event = new Event(type) as Event & {
        detail: ProjectionEventMap<F, M, A, K>[E]
      }

      event.detail = detail
      void this.eventTarget.dispatchEvent(event)
    } catch (cause) {
      throw unknownError(cause, 'dispatchEvent')
    }
  }

  /**
   *  █████╗ ███████╗███████╗███████╗██████╗ ████████╗██╗ ██████╗ ███╗   ██╗███████╗
   * ██╔══██╗██╔════╝██╔════╝██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║██╔════╝
   * ███████║███████╗███████╗█████╗  ██████╔╝   ██║   ██║██║   ██║██╔██╗ ██║███████╗
   * ██╔══██║╚════██║╚════██║██╔══╝  ██╔══██╗   ██║   ██║██║   ██║██║╚██╗██║╚════██║
   * ██║  ██║███████║███████║███████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║███████║
   * ╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚══════╝
   */

  /** */
  private assertKey(key: unknown): void {
    if (
      typeof key !== 'string' &&
      (typeof key !== 'number' || !Number.isFinite(key))
    )
      throw new SequencerError(
        'CALLER_ERROR',
        'Map keys must be strings or finite numbers.'
      )
    const validator = this.isValidAttachment as
      ((key: unknown, owner: unknown) => boolean) | undefined
    if (validator && !validator(key, this))
      throw new SequencerError('ATTACHMENT_VALIDATION_FAILED')
  }

  /** */
  private assertRange(start: unknown, end: unknown): void {
    const length = this.length
    if (
      (start !== undefined &&
        (typeof start !== 'number' ||
          !Number.isInteger(start) ||
          start < 0 ||
          start > length)) ||
      (end !== undefined &&
        (typeof end !== 'number' ||
          !Number.isInteger(end) ||
          end < 0 ||
          end > length)) ||
      ((start as number | undefined) ?? 0) >
        ((end as number | undefined) ?? length)
    )
      throw new SequencerError(
        'CALLER_ERROR',
        'The half-open range must be within Projection.length.'
      )
  }

  private assertFootage(
    value: unknown,
    at: unknown,
    attachment: unknown
  ): void {
    const { mode, isValidFootage } = this
    if (mode === 'text') {
      if (typeof value !== 'string')
        throw new SequencerError(
          'CALLER_ERROR',
          'Text Footage must be a string.'
        )
    } else if (mode === 'map' || mode === 'value') {
      if (
        value !== undefined &&
        isValidFootage &&
        !(mode === 'map'
          ? (
              isValidFootage as (
                key: unknown,
                value: unknown,
                owner: unknown
              ) => boolean
            )(at, value, this)
          : (isValidFootage as (value: unknown, owner: unknown) => boolean)(
              value,
              this
            ))
      )
        throw new SequencerError('FOOTAGE_VALIDATION_FAILED')
    } else {
      if (!Array.isArray(value))
        throw new SequencerError(
          'CALLER_ERROR',
          'List and tuple Footage must be arrays.'
        )
      if (isValidFootage)
        for (let i = 0; i < value.length; ++i) {
          const frame = value[i]
          if (
            frame !== undefined &&
            !(mode === 'tuple'
              ? (
                  isValidFootage as (
                    index: number,
                    value: unknown,
                    owner: unknown
                  ) => boolean
                )((at as number) + i, frame, this)
              : (isValidFootage as (value: unknown, owner: unknown) => boolean)(
                  frame,
                  this
                ))
          )
            throw new SequencerError('FOOTAGE_VALIDATION_FAILED')
        }
    }
    if (attachment !== undefined) {
      if (mode === 'tuple' || mode === 'map' || mode === 'value')
        throw new SequencerError(
          'CALLER_ERROR',
          'This mode does not support attachments.'
        )
      const validator = this.isValidAttachment as
        ((value: unknown, owner: unknown) => boolean) | undefined
      if (validator && !validator(attachment, this))
        throw new SequencerError('ATTACHMENT_VALIDATION_FAILED')
    }
    if (this.wasmRef < 0) throw new SequencerError('PROJECTION_DESTROYED')
  }
}

export type * from './types/data.js'
export type * from './types/parameters.js'
export type * from './types/runtime.js'
export { SequencerError, type SequencerErrorCode } from './errors/class.js'
