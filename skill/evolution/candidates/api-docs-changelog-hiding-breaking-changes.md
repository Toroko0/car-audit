# Candidate: API Docs Changelog Skipping Breaking Change Highlight
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Burying removed parameters or changed response types inside ordinary release notes triggers unexpected production errors for upgrading clients. Isolate breaking changes prominently at the top with exact migration steps.
Source Context: Public API documentation release notes
Evidence: Partner integration breaks after upgrading because a renamed response key sat mid-paragraph.
