# Candidate: Approval Chain Missing Explicit Rollback Owner
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: When an SOP defines who approves a change but omits who is authorized to halt or roll it back during an incident, responders stall waiting for sign-off; assign a named on-call rollback authority in every approval gate.
Source Context: Operational change management review
Evidence: Incident recovery stalled for over an hour because operators lacked pre-authorized rollback sign-off in the SOP.
