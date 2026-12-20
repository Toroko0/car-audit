# Candidate: Integration Test Teardown Omission
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Explicitly reset mock timers and clear stubbed network interceptors in `afterEach` test cleanup hooks to prevent test state leakage across test suites.
Source Context: Backend integration test suite setup and teardown hooks
Evidence: Subsequent test cases failed unpredictably because a prior test left stubbed network interceptors active without resetting them in `afterEach`.
