# Attachments

`test.ts` checks attachments carried by inserted and replaced Footage, inherited
inserts and concurrent content ordering. Insertions keep their own attachment;
fragments retain it through existing Footage bindings.

Numeric and binary cases cover duplicate and reordered delivery, pending
extensions, partial deletion, tuple candidates and packed batches. Splices retain
their two-, three- or four-field shape. Acknowledged snapshots store a flat
attachment array and omit it when empty; hydration and merge preserve values
through JSON or MessagePack.

Default wire shapes, disabled mode, malformed metadata and editor lifetime remain
part of the public contract.
Binding reuse, destruction and the existing owner collector release attachment
values with their Footage. Nested snapshots during string conversion remain
independent.
Snapshot accessor failures preserve existing Footage and previously returned Gossip.

Opt-in reads group consecutive values with their attachment in one native read.
Segments need no indices. Both return forms preserve missing Footage in partial
reads. Ordinary reads retain their return types; absent attachments omit the
tuple field.
