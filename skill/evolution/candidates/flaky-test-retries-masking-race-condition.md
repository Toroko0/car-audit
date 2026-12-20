# Candidate: Flaky Test Retries Masking Race Condition
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Avoid configuring blanket CI test retry plugins as a substitute for fixing root-cause non-deterministic timing and concurrency bugs in integration tests.
Source Context: Continuous integration test runner configuration
Evidence: Masking flaky test failures with `--retries=3` allowed a subtle race condition in payment processing logic to slip into production, causing intermittent transaction failures.
