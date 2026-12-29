---
name: sequencer-optimization
description: Optimize Sequencer runtime performance, memory overhead, storage overhead, gossip overhead, bundle size, and generated binary size while preserving correctness, convergence guarantees, and benchmark integrity.
---

# Sequencer Optimization Skill

Use this skill when optimizing Sequencer runtime performance, memory overhead, storage overhead, gossip overhead, bundle size, or generated binary size.

## Objective

Optimize Sequencer as aggressively as possible while preserving its required semantics, convergence guarantees, correctness, representative workloads, benchmark integrity, documentation, and maintainability.

Priorities, in order:

1. **Preserve all required semantics and convergence guarantees.**
2. **Optimize runtime performance to the extreme.**
3. **Remove every operation, allocation, copy, branch, indirection, and state transition not required for correctness.**
4. **Simplify control flow and data flow to the extreme.**
5. **Minimize memory overhead, storage overhead, and gossip overhead.**
6. **Minimize source code, generated code, bundle size, and binary size.**
7. **Maintain accurate documentation.**
8. **Find bottlenecks through runtime analysis and eliminate them.**

Performance is the primary optimization objective, but never knowingly break required semantics or convergence guarantees.

Keep the production bundle as small as possible. Universally beneficial optimizations with zero reproducible regressions may increase bundle size when justified by measurable improvements.

**The absolute production bundle size limit is 250 kB (250,000 bytes), including WebAssembly. This limit must never be exceeded.**

When uncertain whether behavior is semantically required:

- Do not guess.
- Do not silently remove it.
- Identify the exact uncertainty.
- Ask the user before proceeding.

Only make educated optimization attempts. Every optimization decision must be supported by reproducible measurements, profiling data, generated-code inspection, source-level reasoning, or another verifiable form of evidence.

---

## Initial Review

Before selecting an optimization target:

1. Read the current full benchmark table from `README.md` when it is available or has been supplied by the user.

2. Before modifying code for an optimization session, run the complete benchmark suite and retain a fresh full-suite baseline from the current checkout and build. Do not use the README table as a substitute for this baseline.

3. Treat the README benchmark table as historical and competitive context only. The fresh full-suite run is the regression baseline for every optimization attempted from that checkout.

4. Every retained optimization must be compared against the complete baseline suite, not only the benchmark rows expected to improve. Domain-specific changes can cause non-local regressions in apparently unrelated operations.

5. Review the relevant implementation under `src`.

6. Review relevant tests, benchmark implementations, build configuration, generated artifacts, and public interfaces.

7. Review previously attempted optimizations under:

   ```text
   C:\Users\jorts\sequencer\archives\optimizations
   ```

8. Do not repeat an already documented failed optimization unless there is concrete evidence that a materially different implementation could succeed.

9. Identify the real hot path before changing code. Do not optimize a function merely because it appears theoretically inefficient.

10. For every meaningful native/Wasm hot path, explicitly evaluate whether SIMD, instruction-level parallelism (ILP), or memory-level parallelism (MLP) can remove latency or increase throughput.

11. Treat compiler vectorization, unrolling, scheduling, and load overlap as hypotheses that must be verified from the final generated WebAssembly, not assumptions inferred from C++ source.

12. Capture memory overhead, storage overhead, and gossip overhead for the applicable workloads and checkpoints.

13. Measure the current production bundle size for every distributed format and record the remaining capacity under the 250 kB hard limit.

---

## Optimization Scope

Optimization targets may include:

- Execution time.
- Throughput.
- Latency.
- Allocations.
- Memory footprint and peak allocations.
- Memory overhead per live Projection.
- Storage overhead per serialized Sequence.
- Gossip overhead per encoded synchronization message.
- Cache locality.
- Branch count and predictability.
- Instruction count.
- Generated JavaScript size.
- Generated WebAssembly size.
- Final package or bundle size.
- Compressed transfer size.
- Initialization cost.
- JavaScript-to-Wasm boundary cost.
- Unnecessary imports, exports, wrappers, or runtime machinery.
- SIMD utilization and vector width.
- Instruction-level parallelism (ILP).
- Memory-level parallelism (MLP).
- Loop-carried dependencies that block vectorization or overlap.
- Memory layout that prevents contiguous or independent loads.

Prefer removing work entirely over making unnecessary work faster.

---

## Measurement Rules

Use targeted before-and-after measurements for every optimization attempt.

### Memory, Storage, and Gossip Overhead

Measure the additional bytes Sequencer requires beyond the application payload. Report each metric separately in bytes. Lower is better for all three.

#### Memory overhead (B)

Measure the additional memory retained by one live Projection at a defined checkpoint. Include live native allocations and retained JavaScript runtime structures, including slots that reference application values. Exclude the application values themselves and unused Wasm memory capacity.

Identify estimated components and document the accounting method. Report temporary peak allocations separately. Distinguish a continuously edited Projection from one recreated from a compacted Sequence.

#### Storage overhead (B)

Measure the additional bytes required to persist one serialized Sequence at a defined checkpoint. Include binary Cues and any other Sequencer metadata required to restore the Projection. Exclude encoded application payloads and external storage-system overhead.

Measure the actual serialized representation. When binary Cues are the only additional data, report their byte length directly. Record the compaction and acknowledgement state.

#### Gossip overhead (B)

Measure the additional bytes in one encoded synchronization message. Include Sequencer metadata, synchronization framing, and any acknowledgements carried in that message. Exclude encoded application payloads, unrelated application envelopes, and transport headers.

A batch of multiple updates sent in one message counts as one message. Count shared metadata once. Report standalone acknowledgement messages separately and include them in the synchronization total.

Record the number of messages, updates per message, and total gossip overhead for the workload. Compute the mean per message by dividing the total gossip overhead by the message count. Never divide by the update count when reporting per-message overhead.

#### Comparison Rules

- Use equivalent application data, edit histories, author membership, acknowledgement state, and lifecycle checkpoints.
- Keep the payload encoding, serialization settings, and batch boundaries identical unless the optimization explicitly targets one of them.
- When batching changes, compare the same logical edits and report both per-message overhead and total overhead for the complete exchange.
- Measure protocol bytes before external compression. Report compressed sizes separately.
- Report baseline bytes, candidate bytes, absolute byte changes, and percentage changes for each applicable metric. Use N/A for percentage changes from a zero baseline.
- Mark unavailable measurements as N/A and explain what is missing. Never treat missing data as zero.
- Keep bundle size separate from all three overhead metrics. The 250 kB cap applies to production bundles only.

### Controlled Environment

Use the same:

- Benchmark command.
- Benchmark implementation.
- Build configuration.
- Compiler and compiler flags.
- Runtime and runtime version.
- Machine.
- Machine power state.
- Background-process conditions.
- Input data.
- Random seeds when applicable.
- Warm-up procedure.
- Iteration count.
- Run count.
- Measurement method.
- Competitor versions.

Do not change benchmark methodology between the baseline and candidate.

### Minimum Runs

Run both the baseline and candidate at least three times.

Retain the raw output from every run.

For very large, stable, and consistently one-sided differences, additional runs are not required merely as ceremony.

### Noisy Results

Consider a result noisy when variance is large enough that it could plausibly change the optimization decision.

When results are noisy, mixed, or close:

1. Run the baseline and candidate at least five times each.
2. Use the median as the primary result.
3. Report dispersion using standard deviation or interquartile range.
4. Inspect the distributions rather than relying only on averages.
5. Increase the run count when the distributions still overlap materially.
6. Never accept or reject a change based on one noisy run.

Use identical run counts for the baseline and candidate. When additional candidate runs are collected, collect the corresponding additional baseline runs.

### Full-Suite Regression Guard

A targeted benchmark is never sufficient to accept an optimization.

For every optimization candidate:

1. Run the complete benchmark suite against the baseline build before the optimization when that fresh session baseline has not already been captured.
2. Run the complete benchmark suite against the candidate after the optimization.
3. Use the same benchmark implementation, build mode, compiler flags, runtime, machine, inputs, warm-up procedure, and measurement method.
4. Compare every benchmark row, including domains and operations that the optimization was not expected to affect.
5. Produce a complete before/after diff for the suite.
6. Investigate every apparent regression instead of assuming an unrelated benchmark cannot have been affected.
7. When an apparent regression is within noise, rerun that row or relevant suite subset using the noisy-result procedure until the decision is resolved.
8. Do not retain an optimization with a reproducible benchmark regression unless the user explicitly accepts a quantified tradeoff for a larger system-level benefit.
9. Never accept a bundle-size increase when any benchmark row, memory metric, storage overhead, or gossip overhead exhibits a reproducible regression.
10. Verify that every production bundle remains within the 250 kB hard limit.

The full-suite baseline may be reused across multiple optimization hypotheses only while the baseline checkout, build configuration, benchmark implementation, runtime, compiler, flags, and environment remain unchanged. If any of those change, capture a new complete baseline.

The purpose of the full-suite guard is specifically to detect non-local effects. Domain-specific source changes may alter inlining, code layout, Wasm size, cache behavior, branch behavior, memory behavior, JavaScript-to-Wasm interactions, or compiler decisions elsewhere.

### Mixed Results

When some affected benchmark rows improve and others regress, report for every affected row:

- Baseline median.
- Candidate median.
- Dispersion.
- Absolute difference.
- Percentage change.
- Fastest competitor.
- Sequencer’s position before and after.
- Sequencer-to-winner ratio before and after.
- Percentage gap from the winner before and after.

Use profiling, generated-code inspection, or focused microbenchmarks when the cause of mixed results is unclear.

Do not hide regressions behind aggregate averages.

### Competitor Comparisons

Apply the same run count, environment, and statistical procedure when benchmarking external implementations.

Report:

- Sequencer’s before-to-after percentage change.
- Fastest competing implementation.
- Sequencer-to-winner ratio before and after.
- Percentage gap from the winner before and after.
- Benchmark rows won before and after.
- Benchmark rows lost before and after.

A reduction in Sequencer’s absolute execution time is not automatically sufficient.

Treat a change as worse when it:

- Increases the relative gap to the winner.
- Causes Sequencer to lose more rows in the target area.
- Improves an artificial microbenchmark while degrading representative workloads.

Any exception must be justified by a documented semantic or system-level benefit and comply with the bundle-size rules.

---

## Bundle-Size and Binary-Size Rules

### Absolute Bundle Size Limit

Keep the production bundle as small as possible.

**The absolute hard limit is 250 kB (250,000 bytes) per production bundle, including WebAssembly, after minification and before gzip or Brotli compression.**

Measure each distributed format independently, including ESM and CommonJS when applicable.

Include all JavaScript and WebAssembly required by the corresponding production bundle. Count embedded WebAssembly only once.

The hard limit applies independently to every production bundle.

Never exceed the hard limit, regardless of:

- Runtime performance improvements.
- Throughput improvements.
- Latency reductions.
- Reductions in memory overhead, storage overhead, or gossip overhead.
- Competitor rankings.
- Benchmark results.
- SIMD utilization.
- Compiler optimizations.
- Compressed transfer size.
- Remaining theoretical optimization opportunities.

A smaller compressed transfer size does not justify exceeding the uncompressed production bundle limit.

The available space below 250 kB is a maximum allowance. It is never a target or an invitation to consume the remaining capacity.

### Bundle Size Growth Policy

Prefer optimizations that improve runtime performance while reducing memory overhead, storage overhead, gossip overhead, and bundle size.

Universally beneficial optimizations may increase bundle size only when all of the following conditions are satisfied:

1. The optimization meaningfully and reproducibly improves runtime performance or reduces memory overhead, storage overhead, or gossip overhead.
2. The complete benchmark suite has been compared against the fresh baseline.
3. No benchmark row exhibits a reproducible regression.
4. No measured memory metric, storage overhead, or gossip overhead regresses reproducibly.
5. Every representative workload improves or remains unchanged within measurement noise.
6. All required semantics and convergence guarantees are preserved.
7. No smaller implementation provides an equivalent benefit.
8. The size increase is explicitly measured and documented.
9. The implementation introduces no unnecessary complexity, duplication, or speculative machinery.
10. Every resulting production bundle remains at or below 250,000 bytes.

A bundle-size increase must provide measurable value.

Never increase bundle size for:

- Speculative performance improvements.
- Unverified compiler optimizations.
- Unmeasured micro-optimizations.
- Benchmark-specific special cases.
- Unnecessary abstractions.
- Duplicated implementations without demonstrated benefit.
- Unused functionality.
- Unnecessary compatibility machinery.
- Theoretical future workloads.
- Improvements that introduce reproducible regressions elsewhere.

When two implementations provide equivalent runtime performance, memory overhead, storage overhead, and gossip overhead, retain the smaller implementation.

When an optimization increases bundle size, actively investigate whether the same improvement can be achieved with fewer generated bytes.

**Bundle-size growth requires zero reproducible regressions in runtime performance, memory overhead, storage overhead, or gossip overhead.**

**The 250 kB hard limit overrides every optimization tradeoff.**

### Size Measurement

Measure size whenever a change could affect generated output.

At minimum, measure all applicable artifacts:

- Raw WebAssembly module.
- Generated JavaScript glue.
- Final distributed JavaScript bundle.
- Final combined or single-file artifact.
- Package output.
- Gzip-compressed output.
- Brotli-compressed output.

Use the exact same:

- Build mode.
- Compiler.
- Linker.
- Minifier.
- Bundler.
- Optimization flags.
- Source-map configuration.
- Compression settings.

Report:

- Baseline bytes.
- Candidate bytes.
- Absolute byte difference.
- Percentage difference.
- Compressed-size difference.
- Remaining bytes under the 250 kB hard limit.
- Percentage of the hard limit consumed.
- Which symbols, functions, imports, exports, wrappers, or runtime features caused the difference when identifiable.

Inspect generated output when size unexpectedly changes.

Prefer changes that improve both runtime performance and artifact size.

A binary-size increase may be accepted only when:

- The runtime improvement or reduction in memory overhead, storage overhead, or gossip overhead is reproducible and meaningful.
- The size cost is explicitly quantified.
- No smaller implementation provides the same benefit.
- The tradeoff is documented.
- The final production bundle satisfies the bundle-size growth policy.
- The final production bundle remains within the hard limit.

Do not increase code or bundle size for speculative performance.

Remove unused:

- Exports.
- Imports.
- Wrappers.
- Helper layers.
- Duplicated branches.
- Runtime checks already guaranteed by internal invariants.
- Compatibility machinery not required by supported environments.
- Generated bindings.
- Metadata.
- Dead code.

Never remove externally required validation or compatibility behavior merely to reduce bytes.

---

## Optimization Loop

Work iteratively. Handle one concrete optimization hypothesis at a time.

### 1. Select a Target

Choose one specific target that:

- Is supported by benchmark, profiling, allocation, cache, branch, instruction, binary-size, or runtime evidence.
- Is not already documented as an equivalent attempted implementation, or could improve on a documented attempt through a materially different implementation.

Do not optimize code merely because it looks inefficient.

### 2. Form a Hypothesis

Document:

- The suspected bottleneck.
- The evidence that it exists.
- The proposed cause.
- Why the proposed change could improve it.
- Which benchmark rows or artifacts should be affected.
- Which semantics, invariants, workloads, or interfaces could be at risk.
- The expected effects on runtime performance, memory overhead, storage overhead, gossip overhead, and artifact sizes.

The hypothesis must be falsifiable.

### 3. Plan the Smallest Safe Change

Prefer the smallest change capable of testing the hypothesis.

Avoid combining unrelated optimizations. Each benchmark result must be attributable to a specific change.

Before adding machinery, determine whether the same result can be achieved by deleting or collapsing existing work.

Prefer implementations that reduce or preserve generated bundle size.

When bundle-size growth appears necessary, identify the expected benefit and investigate smaller implementation alternatives before committing to the additional code.

### 4. Establish the Targeted Baseline

Before modifying the implementation:

1. Ensure a fresh complete benchmark-suite baseline exists for the current checkout and build. Otherwise, run the entire suite now.
2. Run the targeted benchmark with enough repetitions for precise local comparison.
3. Measure applicable memory overhead, storage overhead, gossip overhead, and artifact sizes.
4. Measure every production bundle and record the remaining capacity under the hard limit.
5. Apply the measurement rules.
6. Retain all raw full-suite and targeted results.
7. Record the exact commands and environment.

### 5. Make the Change

Implement the smallest safe version of the optimization.

Keep the implementation:

- Minimal.
- Semantic.
- Readable.
- Locally understandable.
- Consistent with the existing codebase.
- Free of unnecessary abstractions.
- Free of duplicated logic.
- Free of speculative state.

Aggressively inspect the hot path for:

- Repeated conditions.
- Duplicated expressions.
- Avoidable branches.
- Work repeated across branches.
- Checks that can safely occur once before branching.
- Checks guaranteed by internal invariants.
- Redundant loads and stores.
- Redundant conversions.
- Unnecessary temporary objects.
- Unnecessary copies.
- Unnecessary allocation.
- Unnecessary initialization.
- Unnecessary bounds calculations.
- Unnecessary JavaScript-to-Wasm transitions.
- Scalar loops that could use Wasm SIMD.
- Loop-carried dependencies that unnecessarily serialize execution.
- Independent arithmetic that could be reordered, unrolled, or interleaved for ILP.
- Dependent pointer/index walks that serialize memory access.
- Independent loads or traversals that could be interleaved or batched for MLP.
- AoS layouts that block useful contiguous SIMD loads when an SoA or narrower hot representation is justified.
- Address calculations, loads, or comparisons that can be hoisted or shared across SIMD lanes or unrolled iterations.

Collapse branches when their shared work can safely execute once before or after the branch.

Remove operations that are provably unnecessary for correctness and convergence.

### 6. Validate Correctness

Run the targeted tests for the affected area.

Ignore coverage metrics during optimization evaluation.

Ensure all relevant convergence invariants pass. The optimization must continue to guarantee full real-time convergence in every supported scenario.

Never perform any of the following merely to make an optimization pass:

- Weaken tests.
- Delete correctness checks from tests.
- Bypass assertions.
- Narrow test inputs.
- Exclude failing scenarios.
- Alter expected results.
- Redefine semantics.
- Change representative workloads.

When feasible, add a focused regression test for any invariant exposed by the optimization.

### 7. Measure the Candidate

Run the exact targeted baseline procedure against the candidate.

Then run the complete benchmark suite against the candidate and compare every row with the fresh full-suite baseline.

Measure:

- Targeted benchmark results.
- Complete benchmark-suite results.
- Every full-suite before/after percentage change.
- Memory overhead per live Projection and peak memory use.
- Storage overhead per serialized Sequence.
- Gossip overhead per message and per complete exchange.
- Applicable generated artifact sizes.
- Production bundle sizes.
- Remaining capacity under the 250 kB hard limit.
- Relevant competitor results.

Use the same run count for baseline and candidate measurements being directly compared. Any apparent full-suite regression must be resolved with additional matched baseline/candidate runs when noise could change the decision.

If any production bundle exceeds 250,000 bytes, reject the candidate in its current form.

If any production bundle increases in size, verify that the candidate satisfies every condition of the bundle-size growth policy before retaining it.

### 8. Analyze Generated Code and Parallelism

Inspect the final generated JavaScript and WebAssembly whenever an optimization depends on compiler behavior, including SIMD, ILP, MLP, inlining, unrolling, branch elimination, load/store reduction, or constant folding.

Inspect the production-equivalent Wasm artifact after the same optimization and linker passes used by the measured build. Do not rely only on LLVM IR, source assembly, an intermediate Wasm file, or compiler optimization remarks when the final linked module is available.

Check whether the compiler actually:

- Removed the intended operation.
- Inlined the intended function.
- Eliminated the intended branch.
- Folded the intended constant.
- Removed dead code.
- Reduced loads or stores.
- Avoided an allocation.
- Changed the generated binary size.
- Emitted Wasm SIMD instructions when SIMD was expected.
- Kept work scalar when vectorization would have been expected.
- Unrolled or interleaved the loop when ILP was expected.
- Exposed independent load streams or interleaved independent traversals when MLP was expected.
- Introduced extra shuffles, lane extraction, scalarization, bounds work, spills, branches, or conversions that erase the expected gain.

For SIMD-sensitive changes, inspect the relevant function and confirm the actual vector operations and memory operations in the final Wasm. Look for the expected 128-bit vector loads/stores, lane operations, vector arithmetic/comparisons, and reductions rather than assuming auto-vectorization occurred.

For ILP-sensitive changes, inspect whether independent operations are present in the generated instruction stream and whether unnecessary dependency chains remain. Verify that unrolling or interleaving did not merely duplicate work or increase code size without throughput benefit.

For MLP-sensitive changes, inspect the generated load/index sequence and the source data flow to ensure multiple independent memory operations can actually be outstanding. A source-level rewrite does not create MLP if every next address still depends on the previous load.

Use available Wasm inspection tools such as `wasm-objdump`, `wasm2wat`, `wasm-dis`, compiler optimization reports, or equivalent disassembly tooling. Record the exact artifact and command used in the optimization report.

Do not assume a source-level simplification changed machine-level behavior. If the intended low-level transformation is absent, treat that as evidence against the hypothesis and either change the implementation/flags in the smallest justified way or revert the attempt.

### Mandatory SIMD, ILP, and MLP Analysis

For every performance-significant loop, scan, walk, copy, comparison kernel, index update, or memory-intensive hot path, explicitly consider all three forms of parallelism.

#### SIMD

Evaluate:

- Whether multiple iterations perform the same operation on independent values.
- Whether data is contiguous or can be made contiguous without harming the overall design.
- Whether the hot fields should use SoA, packed lanes, or a narrower hot representation.
- Whether branch divergence, gathers, scatters, mixed widths, or lane extraction would erase the gain.
- Whether auto-vectorization is sufficient or explicit Wasm SIMD/intrinsics are justified.
- Whether alignment, aliasing, bounds, or dependency information blocks vectorization.
- Whether a vectorized implementation reduces total instructions and memory traffic in the real workload.

Never keep a SIMD rewrite merely because it uses SIMD. Keep it only when the final Wasm contains the intended vectorization and the representative benchmark improves.

#### Instruction-Level Parallelism (ILP)

Evaluate:

- Dependency chains that serialize arithmetic or address generation.
- Independent expressions that can be reordered.
- Safe loop unrolling or iteration interleaving.
- Multiple independent accumulators.
- Hoisting invariant address calculations, masks, bounds, or constants.
- Duplicated loads that can be separated from dependent consumers.
- Branch structure that prevents independent work from being exposed.

Prefer exposing existing independent work over adding speculative work. Benchmark unrolling carefully because larger Wasm can hurt instruction-cache behavior, download size, and compilation time.

#### Memory-Level Parallelism (MLP)

Evaluate:

- Whether cache-miss latency dominates the path.
- Whether the algorithm contains multiple independent loads that can overlap.
- Whether independent searches, walkers, lookups, or batches can be interleaved.
- Whether SoA or split hot/cold storage allows several useful cache lines to be requested independently.
- Whether pointer/index chasing creates a strict load-to-load dependency chain.
- Whether a small bounded lookahead or batched traversal can expose independent addresses without extra semantic state.
- Whether added memory traffic or working-set growth would outweigh latency hiding.

Do not claim an MLP improvement from a single dependent linked/indexed walk unless the rewrite actually creates independent memory streams.

When SIMD, ILP, or MLP appears promising but the compiler does not emit the intended code, determine why using generated-code inspection before adding source complexity. Possible causes include aliasing assumptions, control flow, loop trip count, data layout, alignment, dependency chains, compiler flags, or profitability heuristics.

Every retained SIMD/ILP/MLP optimization must therefore have four pieces of evidence:

1. A source-level reason the parallelism exists.
2. Generated-Wasm evidence that the intended transformation is present.
3. Reproducible benchmark evidence that it improves the representative target.
4. Quantified effects on memory overhead, storage overhead, gossip overhead, and binary size when applicable.

Any SIMD, ILP, or MLP optimization that increases production bundle size must additionally satisfy the complete bundle-size growth policy.

### 9. Evaluate the Result

Keep the change only when evidence shows a meaningful improvement and the complete benchmark suite shows no reproducible regression, unless the user explicitly accepts a quantified system-level tradeoff.

A user-accepted performance tradeoff does not override the absolute bundle-size limit.

Bundle-size growth requires zero reproducible regressions in runtime performance, memory overhead, storage overhead, or gossip overhead.

Consider:

- Median performance.
- Dispersion.
- Distribution overlap.
- Complete benchmark-suite diff.
- Affected benchmark rows.
- Unrelated benchmark rows that changed unexpectedly.
- Representative workloads.
- Competitor position.
- Generated code.
- Source-code size.
- Bundle and binary size.
- Remaining capacity under the bundle-size hard limit.
- Memory overhead and peak memory use.
- Storage overhead.
- Gossip overhead.
- Initialization cost.
- Complexity.
- Correctness risk.
- Convergence guarantees.

Prefer Pareto improvements that improve one or more important dimensions without worsening another.

A justified increase in bundle size is permitted when the candidate satisfies every condition of the bundle-size growth policy.

If the change does not improve its target, revert it completely.

If the result is statistically or practically inconclusive, revert it unless additional profiling or benchmarking can resolve the uncertainty immediately.

If the candidate exceeds the bundle-size hard limit, reduce its size or revert it.

Do not retain speculative optimization code.

### 10. Document the Attempt

Create a record under:

```text
C:\Users\jorts\sequencer\archives\optimizations\{targetDescriptiveName}
```

Document:

- Target.
- Hypothesis.
- Bottleneck evidence.
- Relevant source locations.
- Previous related attempts.
- Implementation details.
- Benchmark environment.
- Compiler and runtime versions.
- Commands used.
- Build flags.
- Run count.
- Raw full-suite baseline results.
- Raw full-suite candidate results.
- Complete full-suite before/after diff.
- Every investigated apparent regression and its resolution.
- Raw targeted baseline results.
- Raw targeted candidate results.
- Medians.
- Variance or interquartile range.
- Absolute differences.
- Percentage changes.
- Competitor results.
- Relative gaps before and after.
- Bundle and binary sizes before and after.
- Remaining bytes under the 250 kB hard limit.
- Bundle-size growth justification when applicable.
- Smaller implementation alternatives investigated when applicable.
- Memory overhead and peak memory use before and after.
- Storage overhead before and after, including compaction state.
- Gossip overhead before and after, including message counts, batch sizes, and totals.
- Affected tests.
- Convergence-invariant results.
- Generated-code findings.
- SIMD analysis and whether vector instructions were actually emitted.
- ILP analysis and whether dependency-breaking, unrolling, or interleaving appeared in final Wasm.
- MLP analysis and whether independent memory operations were actually exposed.
- Exact Wasm artifact and disassembly/inspection command used.
- Final decision.
- Reason the change was kept or reverted.
- Possible future investigations.

Document failed attempts as carefully as successful ones so they are not repeated without new evidence.

### 11. Repeat

Repeat the loop with the next evidence-backed optimization target.

Do not continue modifying a retained optimization while its effect remains unclear. Establish a clean measured result before beginning the next hypothesis.

---

## Code Constraints

Keep the code semantic, minimal, readable, and consistent with the existing codebase.

Prefer:

- Deleting work.
- Deleting state.
- Deleting branches.
- Deleting abstractions.
- Simpler data flow.
- Fewer allocations.
- Fewer copies.
- Fewer conversions.
- Fewer loads and stores.
- Fewer JavaScript-to-Wasm calls.
- Fewer imports and exports.
- Better locality.
- Smaller retained runtime structures.
- More compact Sequence and Gossip metadata.
- Useful SIMD over scalar repetition when verified in final Wasm.
- Exposed ILP by shortening dependency chains and interleaving independent work.
- Exposed MLP through genuinely independent memory operations.
- Smaller hot-path representations.
- Compile-time work over repeated runtime work.
- Direct representations.
- Shared work outside branches.
- Semantic helper functions only when they make the implementation clearer.
- Reducing source and generated code size.
- Implementations that improve performance while reducing bundle size.

Avoid:

- Speculative optimization.
- Unmeasured micro-optimization.
- Benchmark-specific special cases.
- Unrealistic workloads.
- Large abstractions.
- Unnecessary indirection.
- Additional state without demonstrated value.
- Duplicated logic.
- Unrelated refactoring.
- Changing several performance variables at once.
- Retaining unsuccessful code.
- Accepting regressions hidden by aggregate results.
- Changing benchmark methodology between baseline and candidate.
- Optimizing dead or insignificant code.
- Comments that describe behavior no longer present.
- Unjustified bundle-size growth.
- Consuming available bundle capacity without measurable benefit.

---

## Benchmark Integrity

Never manufacture a benchmark win.

Do not:

- Remove required work from only the benchmarked path.
- Cache values that real workloads cannot cache.
- Exclude setup costs that are part of real operation.
- Use different inputs for Sequencer and competitors.
- Reduce correctness guarantees for benchmark builds.
- Alter competitor configurations unfairly.
- Select only favorable runs.
- Discard unfavorable valid measurements.
- Compare different build modes.
- Compare warmed Sequencer results against cold competitors.
- Modify benchmark semantics without explicitly documenting the change.
- Exclude required production code from bundle-size measurements.
- Move required code into separate artifacts merely to bypass the bundle-size hard limit.
- Substitute compressed transfer size for uncompressed production bundle size.
- Count application payload bytes as Sequencer overhead.
- Compare different compaction states without identifying the difference.
- Hide increased total gossip overhead behind a lower per-message average.

Benchmarks must continue to represent real supported behavior.

Never accept a local benchmark win without checking the complete suite for regressions.

---

## Decision Rules

Keep an optimization when:

- Correctness and convergence tests pass.
- Required semantics are preserved.
- The target improvement is reproducible.
- The improvement is practically meaningful.
- The complete benchmark suite has been compared before and after.
- No benchmark row has a reproducible regression unless the user explicitly accepts a quantified system-level tradeoff.
- Competitor position does not materially worsen without justification.
- Memory overhead, storage overhead, and gossip overhead have been evaluated for all applicable workloads.
- Bundle, binary, memory, and complexity costs are acceptable.
- Every production bundle remains at or below 250,000 bytes.
- Any bundle-size increase satisfies the complete bundle-size growth policy.
- The result is fully documented.

Revert an optimization when:

- Its target does not improve.
- The result is inconclusive.
- Variance overwhelms the measured difference.
- Any benchmark row regresses reproducibly without an explicitly accepted tradeoff.
- Representative workloads regress materially.
- It weakens semantics or convergence.
- It requires benchmark manipulation.
- It introduces unjustified complexity or state.
- It produces an unjustified bundle-size or binary-size regression.
- It increases bundle size while introducing a reproducible regression in runtime performance, memory overhead, storage overhead, or gossip overhead.
- Any production bundle exceeds 250,000 bytes.
- Its benefit cannot be reproduced.

---

## Non-Negotiable Rules

**PRESERVE REQUIRED SEMANTICS AND CONVERGENCE GUARANTEES COMPLETELY.**

**OPTIMIZE RUNTIME PERFORMANCE TO THE EXTREME.**

**SIMPLIFY LOGIC AND DATA FLOW TO THE EXTREME.**

**REMOVE EVERY OPERATION AND BRANCH NOT REQUIRED FOR CORRECTNESS.**

**COLLAPSE DUPLICATED BRANCH WORK WHEN SAFE.**

**MINIMIZE MEMORY OVERHEAD, STORAGE OVERHEAD, AND GOSSIP OVERHEAD.**

**MEASURE GOSSIP OVERHEAD PER MESSAGE, INCLUDING BATCHED MESSAGES.**

**MINIMIZE SOURCE CODE, GENERATED CODE, BUNDLE SIZE, AND BINARY SIZE.**

**KEEP THE PRODUCTION BUNDLE AS SMALL AS POSSIBLE.**

**ONLY ALLOW BUNDLE-SIZE GROWTH FOR UNIVERSALLY BENEFICIAL OPTIMIZATIONS WITH ZERO REPRODUCIBLE REGRESSIONS IN RUNTIME PERFORMANCE, MEMORY OVERHEAD, STORAGE OVERHEAD, OR GOSSIP OVERHEAD.**

**NEVER EXCEED THE ABSOLUTE PRODUCTION BUNDLE SIZE LIMIT OF 250 kB (250,000 BYTES), INCLUDING WEBASSEMBLY, REGARDLESS OF PERFORMANCE GAINS.**

**FIND BOTTLENECKS THROUGH RUNTIME ANALYSIS AND ELIMINATE THEM.**

**ANALYZE SIMD, ILP, AND MLP OPPORTUNITIES IN EVERY PERFORMANCE-SIGNIFICANT NATIVE/WASM HOT PATH.**

**VERIFY EXPECTED COMPILER OPTIMIZATIONS FROM THE FINAL GENERATED WEBASSEMBLY. DO NOT ASSUME THEY OCCURRED FROM SOURCE CODE ALONE.**

**ONLY MAKE EDUCATED, FALSIFIABLE OPTIMIZATION ATTEMPTS.**

**RUN AND RETAIN A FRESH COMPLETE BENCHMARK-SUITE BASELINE BEFORE OPTIMIZATION.**

**MEASURE THE TARGETED BASELINE BEFORE MODIFYING CODE.**

**RUN THE COMPLETE BENCHMARK SUITE AFTER EVERY OPTIMIZATION CANDIDATE AND COMPARE EVERY ROW AGAINST BASELINE.**

**DO NOT RETAIN A CANDIDATE WITH A REPRODUCIBLE BENCHMARK REGRESSION UNLESS THE USER EXPLICITLY ACCEPTS THE QUANTIFIED TRADEOFF AND THE BUNDLE-SIZE RULES REMAIN SATISFIED.**

**VALIDATE EVERY CANDIDATE WITH IDENTICAL MEASUREMENT PROCEDURES.**

**REVERT CHANGES THAT DO NOT PRODUCE A REPRODUCIBLE, MEANINGFUL IMPROVEMENT.**

**DOCUMENT SUCCESSFUL AND FAILED ATTEMPTS.**

**BASE EVERY DECISION ON VERIFIABLE, REPRODUCIBLE, TESTED EVIDENCE.**
