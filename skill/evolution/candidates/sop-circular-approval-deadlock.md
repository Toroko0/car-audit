# Candidate: SOP Circular Approval Deadlock
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Configuring a multi-step SOP where two departments are set to mutually approve each other's fallback requests causes an infinite workflow deadlock. Fix: Enforce a strict hierarchical directed acyclic graph (DAG) structure for approval workflows without cycles.
Source Context: approving requests in an enterprise environment where managers escalate to peers.
Evidence: The ticket remains stuck in 'Pending Approval' indefinitely, looping between two approvers' queues.
