# Candidate: Over-Broad Snapshot Tests Causing Rubber-Stamping
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: When tests snapshot large UI or payload trees, unrelated formatting edits trigger noisy diffs that reviewers blindly regenerate; assert targeted semantic invariants or keep snapshots small and cohesive.
Source Context: Frontend CI pipeline where large snapshot diffs hid an unintended permission button removal
Evidence: A broken conditional shipped after reviewers ran the snapshot update command on a 400-line diff without inspecting it.