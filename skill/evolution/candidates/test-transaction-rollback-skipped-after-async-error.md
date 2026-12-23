# Candidate: Async Test Exceptions Skipping Database Transaction Rollback Cleanup

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: When an asynchronous test assertion throws before the teardown handler executes, uncommitted fixture rows leak into subsequent test runs and trigger spurious failures only in specific ordering. Register rollback hooks in a guaranteed finally block and verify table counts before each suite starts.
Source Context: continuous integration suites running stateful database integration tests
Evidence: Observed during flaky test triage of ordered integration test failures across parallel worker pools
