# Candidate: Shared Database State Test Contamination
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Isolate parallel test worker data by wrapping each test case in an isolated transaction rollback or unique schema namespace to prevent cross-test data contamination.
Source Context: Integration test suite running parallel test processes
Evidence: Parallel test runners randomly failed because Test A inserted a record that Test B attempted to query, causing assertion mismatches due to unsanitized shared test state.
