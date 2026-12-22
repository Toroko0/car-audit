# Candidate: Force Non-Standard Fountain Scene Headings and Mixed-Case Character Cues
Target: playbooks/creative-and-media/narrative-and-worldbuilding/screenplays-and-dialogue.md
Rule: Prefix non-standard Fountain scene headings (without `INT`/`EXT`) with `.`, mixed-case character names with `@`, and non-`TO:` transitions with `>` surrounded by required blank lines so plain-text screenplays render cleanly during export.
Source Context: Plain-text screenplay draft formatted for PDF and production export
Evidence: Omitting the leading `.` or `@` causes parsers to misclassify slug lines and character cues as plain action paragraphs, breaking page-per-minute timing.
