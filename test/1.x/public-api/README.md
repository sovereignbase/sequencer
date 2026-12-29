# 1.x public API compatibility

Run with `npm run test:1.x`, or as part of `npm test`.

[contract.ts](contract.ts) checks public method signatures, constructor arguments,
configuration, validators, errors and exported transport/result types against
the exact 1.4.1 package installed as `sequencer-1x-baseline`.

[test.ts](test.ts) checks the released methods and the shared public-API suite.
It also sends current insert, replace, batch and remove operations to a 1.4.1
peer in every mode and both word formats, then applies its acknowledgements.

New features may add contracts. Existing calls, return shapes and behavior must
remain compatible throughout 1.x.
