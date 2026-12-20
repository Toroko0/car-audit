# Candidate: Flaky Test Synchronization Prevention
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Flaky UI test assertions without explicit synchronization cause false-positive build failures; enforce deterministic polling primitives.
Source Context: automated integration test suite validating asynchronous UI state transitions
Evidence: Test runner flagged timeout errors due to race conditions in asynchronous event callbacks
