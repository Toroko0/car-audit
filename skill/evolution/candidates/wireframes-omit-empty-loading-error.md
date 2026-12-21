# Candidate: UI Wireframes Omit Empty, Loading, and Error States
Target: playbooks/creative-and-media/visual-and-design/ui-wireframes-and-user-flows.md
Rule: Design explicit empty-state, loading-skeleton, and error-recovery views alongside every happy-path screen before handing wireframes to engineering. Leaving edge states undefined forces inconsistent ad-hoc implementations during sprint crunch.
Source Context: Web application redesign handing over only populated dashboard screens for build
Evidence: First staging builds displayed blank tables and raw error codes on new accounts; adding dedicated empty and retry states before coding eliminated late UI rework.
