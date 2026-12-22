# Candidate: Prefer Relative Standard Markdown Links for Long-Term PKM Portability
Target: playbooks/knowledge-and-communication/learning-and-habits/pkm-and-second-brains.md
Rule: Store internal knowledge-base links as relative standard Markdown links with `.md` extensions (`[Title](../folder/note.md)`) instead of shortest-path wikilinks when notes may move to Git hosts or other editors; wikilinks and shortest-path resolution break outside the original app.
Source Context: Personal knowledge vault intended to remain readable across Markdown tools
Evidence: Exporting a vault built on `[[Note]]` wikilinks leaves non-clickable links on standard Markdown renderers and repositories.
