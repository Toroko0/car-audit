# Candidate: Add Sticky Fallback Choices to Looping Interactive Fiction Hubs
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: Include a sticky fallback choice (`+ -> fallback_knot`) on every looping dialogue or hub node built from once-only (`*`) choices; exhausting all conditional or once-only options without a fallback halts execution with an out-of-content soft-lock.
Source Context: Branching narrative hub written with once-only dialogue topics
Evidence: After a player selects every `*` choice in a conversation loop, the narrative engine throws a runtime out-of-content error unless a fallback branch catches the flow.
