import type * as Current from '../../../dist/index.js'
import type * as Released from 'sequencer-1x-baseline'

type Assert<T extends true> = T
type Public<T> = { [K in keyof T]: T[K] }

/** Existing consumers must compile against every subsequent 1.x release. */
export type InstanceContract = Assert<
  Public<Current.Projection<string, string>> extends Public<
    Released.Projection<string, string>
  >
    ? true
    : false
>
export type ConstructorContract = Assert<
  ConstructorParameters<
    typeof Released.Projection
  > extends ConstructorParameters<typeof Current.Projection>
    ? true
    : false
>
export type ErrorContract = Assert<
  Public<Current.SequencerError> extends Public<Released.SequencerError>
    ? true
    : false
>
export type ErrorCodes = Assert<
  Released.SequencerErrorCode extends Current.SequencerErrorCode ? true : false
>

/** Old configuration, validators and transport inputs remain accepted. */
type Inputs = [
  Released.TupleParams,
  Released.AttachmentOptions,
  Released.Validation<string, string>,
  Released.TupleValidation<string, string>,
  Released.Gossip<string>,
  Released.Sequence<string>,
]
type Accepted = [
  Current.TupleParams,
  Current.AttachmentOptions,
  Current.Validation<string, string>,
  Current.TupleValidation<string, string>,
  Current.Gossip<string>,
  Current.Sequence<string>,
]
export type InputContract = Assert<Inputs extends Accepted ? true : false>

/** Return values retain the shapes expected by existing consumers. */
type Outputs = [
  Current.Acknowledgement,
  Current.AttachmentRange<string>,
  Current.Batch<string>,
  Current.Change<string>,
  Current.Footage<string>,
  Current.Insertion<string>,
  Current.InsertionWords,
  Current.Result<string>,
  Current.Splice<string>,
  Current.ValueResult<string>,
  Current.ValuesResult<string>,
]
type Expected = [
  Released.Acknowledgement,
  Released.AttachmentRange<string>,
  Released.Batch<string>,
  Released.Change<string>,
  Released.Footage<string>,
  Released.Insertion<string>,
  Released.InsertionWords,
  Released.Result<string>,
  Released.Splice<string>,
  Released.ValueResult<string>,
  Released.ValuesResult<string>,
]
export type OutputContract = Assert<Outputs extends Expected ? true : false>
