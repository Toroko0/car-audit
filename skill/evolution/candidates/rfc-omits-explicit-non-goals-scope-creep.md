# Candidate: RFC Document Omits Explicit Non-Goals Scope Boundary
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Publishing engineering design RFCs without a dedicated non-goals section invites endless review threads asking the proposal to solve adjacent unrelated systems, stalling approval cycles. List explicit out-of-scope boundaries directly beneath the problem statement.
Source Context: Engineering team technical design RFC template
Evidence: Reviewers push back on a focused caching RFC by demanding unrelated authentication and billing refactors inside the same scope.
