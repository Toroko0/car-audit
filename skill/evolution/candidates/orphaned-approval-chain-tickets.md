# Candidate: Orphaned Approval Chain Tickets
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Deleting or archiving an active approval chain leaves pending workflow tickets in an orphaned, un-actionable state. Fix: Implement a cascade rule that either auto-cancels or assigns orphaned tickets to a default administrator pool.
Source Context: updating company policy by removing a redundant approval step while active tickets exist.
Evidence: Users cannot view or progress their submitted requests, which are locked waiting for a deleted policy.
