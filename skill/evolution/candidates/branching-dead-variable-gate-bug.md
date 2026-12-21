# Candidate: Unused Story State Flag Cluttering Branch Logic
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: When refactoring narrative branches without pruning orphaned state flags, dead conditionals silently block intended scenes or display stale references; audit declared flags against active read and write sites before release.
Source Context: Interactive story QA catching an unreachable bonus scene gated by a retired flag name
Evidence: Cleaning unused variables restored accurate state checks across final branch paths.