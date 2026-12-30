# Changelog

## [1.5.2](https://github.com/sovereignbase/sequencer/compare/v1.5.1...v1.5.2) (2026-12-30)


### Bug Fixes

* **ci:** keep release tags without component prefix ([#44](https://github.com/sovereignbase/sequencer/issues/44)) ([d853b9e](https://github.com/sovereignbase/sequencer/commit/d853b9e6c09dc4ea5cd049ea9dff553e4ca255e5))

## [1.5.1](https://github.com/sovereignbase/sequencer/compare/sequencer-v1.5.0...sequencer-v1.5.1) (2026-12-30)


### Bug Fixes

* **ci:** update generated files through pull requests ([#39](https://github.com/sovereignbase/sequencer/issues/39)) ([9f34e5e](https://github.com/sovereignbase/sequencer/commit/9f34e5ef1e5ebcea17d359aa0c79eb5f55afa44c))

## [1.5.0](https://github.com/sovereignbase/sequencer/compare/sequencer-v1.4.1...sequencer-v1.5.0) (2026-12-30)


### Features

* **1.x:** enforce release compatibility ([3cf0cca](https://github.com/sovereignbase/sequencer/commit/3cf0ccaf42402b4c430b3f2a54673b2f8f5e3d85))
* add footage attachments and grouped reads ([2c8010e](https://github.com/sovereignbase/sequencer/commit/2c8010e9bd028eebd2150fd4038b46262902d924))
* add optional application validation ([fc00668](https://github.com/sovereignbase/sequencer/commit/fc00668c9b05bfcfc325cdded538da3a18f4f101))
* add optional application validation ([4560215](https://github.com/sovereignbase/sequencer/commit/456021585b1d08938f186f1a0a86891e601e692e)), closes [#23](https://github.com/sovereignbase/sequencer/issues/23)
* add optional range attachments ([1fcdcc9](https://github.com/sovereignbase/sequencer/commit/1fcdcc903fd4fc2dbafca782891bcc8495a98b1c))
* add optional string-encoded snapshot Footage ([be3c2fa](https://github.com/sovereignbase/sequencer/commit/be3c2faf42f3815a40e67a3548520d03b4ab511f))
* add optional string-encoded snapshots ([2a8be4d](https://github.com/sovereignbase/sequencer/commit/2a8be4db83119adecf2afaa453f21133e5e3df5f)), closes [#10](https://github.com/sovereignbase/sequencer/issues/10)
* add tuple mode ([9c207a6](https://github.com/sovereignbase/sequencer/commit/9c207a61c9742b493e7bee43fa997000cc9f95b5))
* simplify footage attachments and add grouped reads ([7883354](https://github.com/sovereignbase/sequencer/commit/7883354a7de0d44a4598feb110e031a61d0e0eed))
* version 1.0.0 release ([52c2210](https://github.com/sovereignbase/sequencer/commit/52c221071e7cb45bf56efd551940a6216ca6e9ba))
* version 1.0.0 release ([700bf73](https://github.com/sovereignbase/sequencer/commit/700bf7319060a63d41ea4e3ec5ce677d4a98895b))


### Bug Fixes

* catch unexpected errors for traceability ([f44798e](https://github.com/sovereignbase/sequencer/commit/f44798e0e6f7b7bc11348ff4a55c81fdc156db29))
* preserve history after local emptying ([25216d0](https://github.com/sovereignbase/sequencer/commit/25216d087e5714ac6d96e31412ae7cdc5f3d8438))
* preserve history after local emptying ([b623630](https://github.com/sovereignbase/sequencer/commit/b623630859044e2fdb8034f09a4d2bd2833d14ea)), closes [#2](https://github.com/sovereignbase/sequencer/issues/2)
* preserve packed footage after hydration ([6559f72](https://github.com/sovereignbase/sequencer/commit/6559f720351ff5a6b1e49ec91693d11e1ca77adc))
* preserve replicated editing contracts ([84f20c3](https://github.com/sovereignbase/sequencer/commit/84f20c3012a229dd7de8850197a1c3d62e2912ee))
* restore acknowledged compaction and improve traversal ([da19a99](https://github.com/sovereignbase/sequencer/commit/da19a99de1bdd66b198bae129e8ccaac297ecf78)), closes [#5](https://github.com/sovereignbase/sequencer/issues/5) [#6](https://github.com/sovereignbase/sequencer/issues/6)


### Performance Improvements

* add compact binary words encoding ([dcf3b11](https://github.com/sovereignbase/sequencer/commit/dcf3b11da8231c84533cb09ea4d8d566e6fb7edd))
* batch local edits and compact replication metadata ([e498c27](https://github.com/sovereignbase/sequencer/commit/e498c27214c91a099e88bc8b521c503f0446dea4))
* better create speed ([1ed5015](https://github.com/sovereignbase/sequencer/commit/1ed501555825c589a28728d63dd130aac7847eb7))
* better reocver speed ([92b5069](https://github.com/sovereignbase/sequencer/commit/92b50691fcea142e1bc96a311664588bd80ce18f))
* compress binary coordinates and removal updates ([27c234d](https://github.com/sovereignbase/sequencer/commit/27c234da74fc146a05d579a8d644151b03cdb280))
* fuse wasm frame resolution ([f2fb935](https://github.com/sovereignbase/sequencer/commit/f2fb9354f560a2a4fd285a907c3bdeddd090379f))
* fuse wasm frame resolution ([57b9b81](https://github.com/sovereignbase/sequencer/commit/57b9b81d666d19005a464525b63d751acbac6990))
* gate in middle ([3970336](https://github.com/sovereignbase/sequencer/commit/39703360ac9cd57d3202e3524fe59a00a5258635))
* improve map delete method performance ([4897b55](https://github.com/sovereignbase/sequencer/commit/4897b55dbd365297868a7b2e5fbbfdc4b1f846dc))
* optimize snapshot handling and reduce tuple memory ([9c3d92a](https://github.com/sovereignbase/sequencer/commit/9c3d92afbd87cb729e4414107da9f1df8b500ae7))
* reduce identity table memory footprint ([d3108d5](https://github.com/sovereignbase/sequencer/commit/d3108d5d38fd4993ee08393c78a2771429b8e013))
* reduce projection allocations and tuple initialization costs ([7189b28](https://github.com/sovereignbase/sequencer/commit/7189b28764b778256f563ad132803112d0d29da7))
* reduce runtime state and optimize endpoint lookups ([1c0a007](https://github.com/sovereignbase/sequencer/commit/1c0a007fc041db016a20a1f9bba2fb97979bd1a2))
* reduce snapshot allocations and release masked footage ([8cde1de](https://github.com/sovereignbase/sequencer/commit/8cde1de8daafa5dd552f0370dea807ad9de79cc2))
* reduce snapshot and runtime allocation overhead ([eda74a2](https://github.com/sovereignbase/sequencer/commit/eda74a221927504d9ecf144301cd69d2cc340ac4))
* reduce snapshot and runtime allocation overhead ([cbc04fd](https://github.com/sovereignbase/sequencer/commit/cbc04fd9d13ce277d35ee772265c74e05517fdfc))
* reduce traversal overhead and projection memory ([9d09a53](https://github.com/sovereignbase/sequencer/commit/9d09a53c0894c8585f7a255fc30fefa243fb9e47))
* remove apply allocations and insertion wrappers ([bff2484](https://github.com/sovereignbase/sequencer/commit/bff248404d526b62ea7f86244c29fb588a5cb15e))
* retain string footage without character arrays ([a8b04de](https://github.com/sovereignbase/sequencer/commit/a8b04de920ae60bd3c0bdb53171a36a3a6ae85c5))
* speed up tail replacement and snapshot compaction ([4bd0e4a](https://github.com/sovereignbase/sequencer/commit/4bd0e4ae1b352d71ee53cf3cd284e477d5b1bdd4))

## [1.4.1](https://github.com/sovereignbase/sequencer/compare/v1.4.0...v1.4.1) (2026-12-12)


### Performance Improvements

* reduce snapshot and runtime allocation overhead ([eda74a2](https://github.com/sovereignbase/sequencer/commit/eda74a221927504d9ecf144301cd69d2cc340ac4))
* reduce snapshot and runtime allocation overhead ([cbc04fd](https://github.com/sovereignbase/sequencer/commit/cbc04fd9d13ce277d35ee772265c74e05517fdfc))

## [1.4.0](https://github.com/sovereignbase/sequencer/compare/v1.3.0...v1.4.0) (2026-11-29)


### Features

* add optional application validation ([fc00668](https://github.com/sovereignbase/sequencer/commit/fc00668c9b05bfcfc325cdded538da3a18f4f101))
* add optional application validation ([4560215](https://github.com/sovereignbase/sequencer/commit/456021585b1d08938f186f1a0a86891e601e692e)), closes [#23](https://github.com/sovereignbase/sequencer/issues/23)

## [1.3.0](https://github.com/sovereignbase/sequencer/compare/v1.2.12...v1.3.0) (2026-11-29)


### Features

* add footage attachments and grouped reads ([2c8010e](https://github.com/sovereignbase/sequencer/commit/2c8010e9bd028eebd2150fd4038b46262902d924))
* add optional range attachments ([1fcdcc9](https://github.com/sovereignbase/sequencer/commit/1fcdcc903fd4fc2dbafca782891bcc8495a98b1c))
* simplify footage attachments and add grouped reads ([7883354](https://github.com/sovereignbase/sequencer/commit/7883354a7de0d44a4598feb110e031a61d0e0eed))

## [1.2.12](https://github.com/sovereignbase/sequencer/compare/v1.2.11...v1.2.12) (2026-11-27)


### Performance Improvements

* speed up tail replacement and snapshot compaction ([4bd0e4a](https://github.com/sovereignbase/sequencer/commit/4bd0e4ae1b352d71ee53cf3cd284e477d5b1bdd4))

## [1.2.11](https://github.com/sovereignbase/sequencer/compare/v1.2.10...v1.2.11) (2026-11-27)


### Performance Improvements

* reduce snapshot allocations and release masked footage ([8cde1de](https://github.com/sovereignbase/sequencer/commit/8cde1de8daafa5dd552f0370dea807ad9de79cc2))

## [1.2.10](https://github.com/sovereignbase/sequencer/compare/v1.2.9...v1.2.10) (2026-11-24)


### Performance Improvements

* batch local edits and compact replication metadata ([e498c27](https://github.com/sovereignbase/sequencer/commit/e498c27214c91a099e88bc8b521c503f0446dea4))

## [1.2.9](https://github.com/sovereignbase/sequencer/compare/v1.2.8...v1.2.9) (2026-11-22)


### Performance Improvements

* compress binary coordinates and removal updates ([27c234d](https://github.com/sovereignbase/sequencer/commit/27c234da74fc146a05d579a8d644151b03cdb280))

## [1.2.8](https://github.com/sovereignbase/sequencer/compare/v1.2.7...v1.2.8) (2026-11-21)


### Performance Improvements

* add compact binary words encoding ([dcf3b11](https://github.com/sovereignbase/sequencer/commit/dcf3b11da8231c84533cb09ea4d8d566e6fb7edd))

## [1.2.7](https://github.com/sovereignbase/sequencer/compare/v1.2.6...v1.2.7) (2026-11-20)


### Performance Improvements

* retain string footage without character arrays ([a8b04de](https://github.com/sovereignbase/sequencer/commit/a8b04de920ae60bd3c0bdb53171a36a3a6ae85c5))

## [1.2.6](https://github.com/sovereignbase/sequencer/compare/v1.2.5...v1.2.6) (2026-11-14)


### Performance Improvements

* reduce traversal overhead and projection memory ([9d09a53](https://github.com/sovereignbase/sequencer/commit/9d09a53c0894c8585f7a255fc30fefa243fb9e47))

## [1.2.5](https://github.com/sovereignbase/sequencer/compare/v1.2.4...v1.2.5) (2026-11-12)


### Performance Improvements

* reduce identity table memory footprint ([d3108d5](https://github.com/sovereignbase/sequencer/commit/d3108d5d38fd4993ee08393c78a2771429b8e013))

## [1.2.4](https://github.com/sovereignbase/sequencer/compare/v1.2.3...v1.2.4) (2026-11-12)


### Performance Improvements

* optimize snapshot handling and reduce tuple memory ([9c3d92a](https://github.com/sovereignbase/sequencer/commit/9c3d92afbd87cb729e4414107da9f1df8b500ae7))

## [1.2.3](https://github.com/sovereignbase/sequencer/compare/v1.2.2...v1.2.3) (2026-11-10)


### Performance Improvements

* reduce runtime state and optimize endpoint lookups ([1c0a007](https://github.com/sovereignbase/sequencer/commit/1c0a007fc041db016a20a1f9bba2fb97979bd1a2))

## [1.2.2](https://github.com/sovereignbase/sequencer/compare/v1.2.1...v1.2.2) (2026-11-10)


### Performance Improvements

* remove apply allocations and insertion wrappers ([bff2484](https://github.com/sovereignbase/sequencer/commit/bff248404d526b62ea7f86244c29fb588a5cb15e))

## [1.2.1](https://github.com/sovereignbase/sequencer/compare/v1.2.0...v1.2.1) (2026-11-10)


### Performance Improvements

* reduce projection allocations and tuple initialization costs ([7189b28](https://github.com/sovereignbase/sequencer/commit/7189b28764b778256f563ad132803112d0d29da7))

## [1.2.0](https://github.com/sovereignbase/sequencer/compare/v1.1.1...v1.2.0) (2026-11-09)


### Features

* add tuple mode ([9c207a6](https://github.com/sovereignbase/sequencer/commit/9c207a61c9742b493e7bee43fa997000cc9f95b5))


### Performance Improvements

* improve map delete method performance ([4897b55](https://github.com/sovereignbase/sequencer/commit/4897b55dbd365297868a7b2e5fbbfdc4b1f846dc))

## [1.1.1](https://github.com/sovereignbase/sequencer/compare/v1.1.0...v1.1.1) (2026-10-20)


### Bug Fixes

* catch unexpected errors for traceability ([f44798e](https://github.com/sovereignbase/sequencer/commit/f44798e0e6f7b7bc11348ff4a55c81fdc156db29))

## [1.1.0](https://github.com/sovereignbase/sequencer/compare/v1.0.2...v1.1.0) (2026-10-20)


### Features

* add optional string-encoded snapshot Footage ([be3c2fa](https://github.com/sovereignbase/sequencer/commit/be3c2faf42f3815a40e67a3548520d03b4ab511f))
* add optional string-encoded snapshots ([2a8be4d](https://github.com/sovereignbase/sequencer/commit/2a8be4db83119adecf2afaa453f21133e5e3df5f)), closes [#10](https://github.com/sovereignbase/sequencer/issues/10)

## [1.0.2](https://github.com/sovereignbase/sequencer/compare/v1.0.1...v1.0.2) (2026-10-20)


### Bug Fixes

* preserve replicated editing contracts ([84f20c3](https://github.com/sovereignbase/sequencer/commit/84f20c3012a229dd7de8850197a1c3d62e2912ee))
* restore acknowledged compaction and improve traversal ([da19a99](https://github.com/sovereignbase/sequencer/commit/da19a99de1bdd66b198bae129e8ccaac297ecf78)), closes [#5](https://github.com/sovereignbase/sequencer/issues/5) [#6](https://github.com/sovereignbase/sequencer/issues/6)

## [1.0.1](https://github.com/sovereignbase/sequencer/compare/v1.0.0...v1.0.1) (2026-10-18)


### Bug Fixes

* preserve history after local emptying ([25216d0](https://github.com/sovereignbase/sequencer/commit/25216d087e5714ac6d96e31412ae7cdc5f3d8438))
* preserve history after local emptying ([b623630](https://github.com/sovereignbase/sequencer/commit/b623630859044e2fdb8034f09a4d2bd2833d14ea)), closes [#2](https://github.com/sovereignbase/sequencer/issues/2)

## 1.0.0 (2026-10-13)


### Features

* extremely fast typescript implementation of a list crdt ([d2e750c](https://github.com/sovereignbase/sequencer/commit/d2e750c988c0c4c0d617be909b8b8154d8ba9508))
* version 1.0.0 release ([52c2210](https://github.com/sovereignbase/sequencer/commit/52c221071e7cb45bf56efd551940a6216ca6e9ba))
* version 1.0.0 release ([700bf73](https://github.com/sovereignbase/sequencer/commit/700bf7319060a63d41ea4e3ec5ce677d4a98895b))


### Bug Fixes

* preserve packed footage after hydration ([6559f72](https://github.com/sovereignbase/sequencer/commit/6559f720351ff5a6b1e49ec91693d11e1ca77adc))


### Performance Improvements

* better create speed ([1ed5015](https://github.com/sovereignbase/sequencer/commit/1ed501555825c589a28728d63dd130aac7847eb7))
* better reocver speed ([92b5069](https://github.com/sovereignbase/sequencer/commit/92b50691fcea142e1bc96a311664588bd80ce18f))
* fuse wasm frame resolution ([f2fb935](https://github.com/sovereignbase/sequencer/commit/f2fb9354f560a2a4fd285a907c3bdeddd090379f))
* fuse wasm frame resolution ([57b9b81](https://github.com/sovereignbase/sequencer/commit/57b9b81d666d19005a464525b63d751acbac6990))
* gate in middle ([3970336](https://github.com/sovereignbase/sequencer/commit/39703360ac9cd57d3202e3524fe59a00a5258635))

## [1.4.0](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.7...v1.4.0) (2026-06-09)


### Features

* extremely fast typescript implementation of a list crdt ([d2e750c](https://github.com/sovereignbase/convergent-replicated-list/commit/d2e750c988c0c4c0d617be909b8b8154d8ba9508))

## [1.3.7](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.6...v1.3.7) (2026-05-23)


### Performance Improvements

* improve batch speeds with a next tracker reducing recursive ops ([27c1e2e](https://github.com/sovereignbase/convergent-replicated-list/commit/27c1e2e3cb9565adba6b7d6fc3df443f7eddb830))

## [1.3.6](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.5...v1.3.6) (2026-05-23)


### Performance Improvements

* improve batch speeds with some small degrations elsewhere ([e164c2a](https://github.com/sovereignbase/convergent-replicated-list/commit/e164c2a767f66702296f2e624415483c5ca8d494))

## [1.3.5](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.4...v1.3.5) (2026-05-23)


### Performance Improvements

* add multi delete capability to the class and scenario optimized insert etc. ([35afdae](https://github.com/sovereignbase/convergent-replicated-list/commit/35afdae5a0f9dd69e0fbb89c994f3651d5e1bec0))
* use splice replacement helper for root overwrites ([ec55cf0](https://github.com/sovereignbase/convergent-replicated-list/commit/ec55cf036411d20e99746f70ebc0e6bbcfbc1c9e))

## [1.3.4](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.3...v1.3.4) (2026-05-23)


### Performance Improvements

* overwrite scenario improvements in bench ([0a71894](https://github.com/sovereignbase/convergent-replicated-list/commit/0a71894f4816616bb34ddabff3c0e2ad959b0e4a))

## [1.3.3](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.2...v1.3.3) (2026-05-23)


### Bug Fixes

* handle tombstoned predecessor ordering in shuffled gossip ([cba5783](https://github.com/sovereignbase/convergent-replicated-list/commit/cba5783e4aade1155358b44e99c9d61dd46fb512))
* re-push with fingers crossed (maybe github actions work this time) ([0b212a4](https://github.com/sovereignbase/convergent-replicated-list/commit/0b212a4b8cf6e8434b2bc56e7e507ef9c27af0cf))


### Performance Improvements

* improve read speed ([b24b3f6](https://github.com/sovereignbase/convergent-replicated-list/commit/b24b3f67765833d0188c7349cda166678e8e63eb))

## [1.3.2](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.1...v1.3.2) (2026-05-23)


### Bug Fixes

* readme dep compat info ([641e808](https://github.com/sovereignbase/convergent-replicated-list/commit/641e808f066156471181cbc38bd476573cc939c3))

## [1.3.1](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.3.0...v1.3.1) (2026-05-23)


### Bug Fixes

* have to just get actions to re-run because github is big pile of .... ([bed377d](https://github.com/sovereignbase/convergent-replicated-list/commit/bed377d306e7ee9f19528caba6c57281bd4254a2))

## [1.3.0](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.2.1...v1.3.0) (2026-05-23)


### Features

* improve merge performance ([a16988c](https://github.com/sovereignbase/convergent-replicated-list/commit/a16988c1fa39b2f05cdbc90075f9fb8166880b59))


### Performance Improvements

* speed remote insert visibility ([e0e0a3b](https://github.com/sovereignbase/convergent-replicated-list/commit/e0e0a3b99087d20185b61beb98ecd1fa99591224))

## [1.2.1](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.2.0...v1.2.1) (2026-05-23)


### Bug Fixes

* snapshot hydration recursion error ([01a7de8](https://github.com/sovereignbase/convergent-replicated-list/commit/01a7de867bad66896e22db3ad6604bbcad8d3c6c))

## [1.2.0](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.1.0...v1.2.0) (2026-05-15)


### Features

* optimize ([9ec815a](https://github.com/sovereignbase/convergent-replicated-list/commit/9ec815a82089b1f029998e4b43541b07c7232a01))

## [1.1.0](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.9...v1.1.0) (2026-05-14)


### Features

* add find method to CRList class. ([b4ebd5f](https://github.com/sovereignbase/convergent-replicated-list/commit/b4ebd5ff2de2839910eab7129078a426ab77ac49))

## [1.0.9](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.8...v1.0.9) (2026-05-09)


### Bug Fixes

* bumbed dependencies. ([941aa48](https://github.com/sovereignbase/convergent-replicated-list/commit/941aa48d1ee30cd445c3ad01b976bed7fa14f0af))

## [1.0.8](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.7...v1.0.8) (2026-04-23)


### Bug Fixes

* bumbed dependencies. ([b855cbe](https://github.com/sovereignbase/convergent-replicated-list/commit/b855cbed1081706b71c41b78d2b553847013c697))

## [1.0.7](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.6...v1.0.7) (2026-04-16)


### Bug Fixes

* Removed problematic 'appendace of an already existing value to change event' in __merge relink path. ([a177786](https://github.com/sovereignbase/convergent-replicated-list/commit/a177786af4bff1e8d2ac8ebd74dcc3926e2a233f))

## [1.0.6](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.5...v1.0.6) (2026-04-16)


### Bug Fixes

* Removed stupid and useless AI written notation from readme. ([bf0a74a](https://github.com/sovereignbase/convergent-replicated-list/commit/bf0a74a0bfa223b0dee85ff74aa49a10f4526570))

## [1.0.5](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.4...v1.0.5) (2026-04-16)


### Bug Fixes

* Clarified documentation and other fixes. ([7cf90a5](https://github.com/sovereignbase/convergent-replicated-list/commit/7cf90a5507ec737c83668dfd6e872cad08f968ca))

## [1.0.4](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.3...v1.0.4) (2026-04-14)


### Bug Fixes

* added fixes and tests to ensure mutation safety of change event payloads. ([e6c547a](https://github.com/sovereignbase/convergent-replicated-list/commit/e6c547a01f82462dae8734eda57f20a43d5150b8))

## [1.0.3](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.2...v1.0.3) (2026-04-12)


### Bug Fixes

* Tiny details... ([7ecd6b5](https://github.com/sovereignbase/convergent-replicated-list/commit/7ecd6b59379f97d8b7127d8bd0caf4f85689a4d2))

## [1.0.2](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.1...v1.0.2) (2026-04-11)


### Bug Fixes

* returns copies instead so mutations to value reads do not corrupt replica. ([26f1107](https://github.com/sovereignbase/convergent-replicated-list/commit/26f1107d894f7815a19b4fa1a9d92c077c41464b))

## [1.0.1](https://github.com/sovereignbase/convergent-replicated-list/compare/v1.0.0...v1.0.1) (2026-04-11)


### Bug Fixes

* alinged type surface with other cr classes.. ([ffbd0ee](https://github.com/sovereignbase/convergent-replicated-list/commit/ffbd0eec50a6d9864a819f738a0d62dbb1802610))

## 1.0.0 (2026-04-09)


### Features

* First version! ([aac43d7](https://github.com/sovereignbase/convergent-replicated-list/commit/aac43d76bbc25257bfd0c3885240a3a11119f651))
* First version! ([f3228b0](https://github.com/sovereignbase/convergent-replicated-list/commit/f3228b0592521319b158a470705df8514a8b1ebf))

## Changelog

## version - date

- changes
