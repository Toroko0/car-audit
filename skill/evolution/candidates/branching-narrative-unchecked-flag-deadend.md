# Candidate: Branching Narrative Dead-Ends From Unchecked State Flags
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: Gating downstream dialogue choices on combinations of boolean story flags without a fallback branch creates silent dead-ends where players exhaust options and cannot advance the scene. Validate reachability across flag states and always author an unconditional default exit node.
Source Context: interactive branching narrative graph
Evidence: Automated graph traversal detects unreachable ending nodes whenever mutually exclusive early flags leave a late scene with zero valid transitions.
