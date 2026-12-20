# Candidate: Untracked Branching Flags Create Unreachable Narrative Endings
Target: playbooks/creative-and-media/narrative-and-worldbuilding/interactive-fiction-and-branching.md
Rule: Gating interactive scenes behind compound boolean state flags without automated graph reachability checks leaves endings permanently unreachable when upstream choices become mutually exclusive. Run a static path validator across all choice nodes before publishing builds.
Source Context: Branching visual novel and interactive fiction dialogue graph
Evidence: A secret ending requires two faction flags that are silently cleared by incompatible mandatory chapters earlier in the script.
