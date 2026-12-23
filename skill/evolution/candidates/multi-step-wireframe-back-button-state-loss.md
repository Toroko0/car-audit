# Candidate: Multi-Step Flow Wireframe Discarding Draft on Back Navigation

Target: playbooks/creative-and-media/visual-and-design/ui-wireframes-and-user-flows.md
Rule: Specifying multi-step onboarding or checkout wireframes without defining back-button and history-state behavior causes silent data loss when users step backward to verify earlier fields. Annotate every multi-step flow with draft persistence rules and non-destructive backward navigation transitions.
Source Context: Product design team handing off a four-step registration flow wireframe for web implementation
Evidence: MDN History API documentation outlines how browser navigation events interact with application state and require explicit state synchronization.
