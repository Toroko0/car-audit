# Candidate: Branching Choice Leading to Unrecoverable Soft Lock
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: When an ending depends on a flag collected only in an optional early branch, players can hit unwinnable dead ends hours later; run graph reachability checks or provide an alternate path to obtain critical state.
Source Context: Interactive narrative playtest reaching a final chapter gate with no valid dialogue options left
Evidence: Automated branch-graph validation uncovered two unreachable endings caused by an optional clue check.