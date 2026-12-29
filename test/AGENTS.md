# Test structure

- Test Projection through its public API. Group expectations by method and mode under `test/Projection`.
- Put imports first, then the `describe` and `it` blocks. Keep their names and assertions readable as the method's contract.
- Put fixtures, generators, transport setup and other preparation below those blocks. Use function declarations where earlier tests need them.
- Keep assertions in the test bodies. Preparation helpers must not hide expectations or compute expected results using the implementation being tested.
- Include concise static boundary cases and fast-check properties for both valid and invalid inputs. Generate application values as well as parameters and replication histories.
- Use a fresh fast-check seed on normal runs. Preserve its reported seed and path when investigating a failure; do not fix the normal suite to one seed.
- Generate valid replication data through public operations and events. Exercise duplicate, delayed and reordered delivery, concurrent edits, snapshots and acknowledged compaction.
- Check local rejection through the public error contract. Check remote rejection through `violation`, the original input reference and unchanged rejected state.
- Preserve existing convergence and acknowledgement rules when moving tests. Register participating Authors before removals; do not require unregistered offline history to survive acknowledged compaction.
- Remove obsolete expectations for retired APIs. Do not retain empty test bodies, silent skips or compatibility adapters for removed behavior.
