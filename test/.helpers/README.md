# Shared test helpers

| Helper                               | Responsibility                                                                                |
| ------------------------------------ | --------------------------------------------------------------------------------------------- |
| [replica.ts](replica.ts)             | Capture public Gossip/change events, create peers, deliver or restart, and shuffle packets.   |
| [browser.ts](browser.ts)             | Bundle the current source and load independent Chromium pages.                                |
| [browser-entry.ts](browser-entry.ts) | Browser transport codec and mode-specific editing fixtures.                                   |
| [history.ts](history.ts)             | Execute recorded histories and return local models, reads, changes and delivery observations. |
| [histories.ts](histories.ts)         | Retain reduced edit histories and their provenance.                                           |

Assertions belong in the test bodies. Helpers do not implement an alternate
runtime. Fixed malformed/coordinate cases use independent binary fixture writers
in [.shared](../.shared). Stress Worker code lives in [stress/.helpers](../stress/.helpers/scenario.mjs).
