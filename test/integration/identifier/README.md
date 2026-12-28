# Identifier export

The ESM and CommonJS package subpaths load without initializing Wasm.
Fresh generated inputs cover canonical identifiers, uint32 boundaries,
little-endian conversion, byte-view offsets and invalid inputs.
Conversion failures use the same `SequencerError` class as the main entry.
