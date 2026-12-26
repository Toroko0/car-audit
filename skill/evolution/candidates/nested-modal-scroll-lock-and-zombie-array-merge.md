# Candidate: Nested Modal Scroll-Lock Leak and Partial-Merge Array Retention

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Capture body `overflow` at module scope only when the modal stack transitions `0 -> 1` and restore when `1 -> 0` (never in per-instance cleanup closures). When clearing an optional ID-list field via `{ ...existing, ...updates }`, explicitly emit `[]` once async hydration completes so deleted references do not silently reappear.
Source Context: React modal portal managing stacked dialogs and an edit form with asynchronously loaded attachment references.
Evidence: Opening modal A (`overflow: ''`), opening modal B (`'hidden'`), unmounting A first, then closing B restored `'hidden'` permanently; omitting `attachmentIds` from an edit payload caused object spread to retain old IDs even when inline attachments were emptied.
