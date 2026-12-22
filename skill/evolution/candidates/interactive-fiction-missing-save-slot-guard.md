# Candidate: Interactive Fiction Missing Save Slot Guard
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: Changing variable names or story graph IDs in post-launch interactive fiction patches breaks existing player saves stuck mid-chapter; version state schemas explicitly and provide safe fallback defaults for renamed flags.
Source Context: Live-updated interactive fiction story patch
Evidence: Readers updating mid-book lost progress on restart because old saved checkpoint flags disappeared from the scene graph.
