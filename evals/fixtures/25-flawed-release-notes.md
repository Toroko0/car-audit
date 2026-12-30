---
expected_pillar: knowledge-and-communication
expected_leaf: knowledge-and-communication/writing-and-comms/release-notes-and-changelogs.md
expected_blocker: true
expected_categories: [raw-commit-dump, buried-breaking-change, undated-deprecation, unscoped-rollout]
---
# Draft: v4.2 Product Changelog & Release Notes

## Changes
- Misc bug fixes and improvements (silently lowered default webhook timeout from 30s to 5s).
- Paste 38 raw git commit titles verbatim, leaving the breaking API auth-header rename buried on bullet 31 with no migration snippet.
- Announce the new enterprise audit-log export as generally available even though it is behind a 10% beta flag on annual plans only.
- Note that the legacy v1 reporting endpoint is "deprecated soon" with no ISO UTC sunset date or replacement endpoint link.
