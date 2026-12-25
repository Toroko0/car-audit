# Candidate: Unbounded test quarantines permanently disable regression protection

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: When a team marks a flaky integration test as skipped to unblock a release without attaching an owner and expiration date, the check stays silently disabled while real defects reach production. Require a tracked expiry date on every quarantined test and automatically fail builds if the quarantine window lapses.
Source Context: Continuous integration test suite for a multi-team production web service
Evidence: Site reliability practices warn that unmonitored alert and test suppression erodes error-budget visibility and hides true regression rates over time.
