# Candidate: Shared Mutable Test Fixtures Cause Flaky Parallel CI Failures
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Letting concurrent unit or integration test workers mutate the same hardcoded database rows, ports, or temp directories triggers intermittent order-dependent failures in CI. Isolate each test with ephemeral ports, unique temporary directories, and rolled-back transactions or per-worker schemas.
Source Context: automated test suite reliability
Evidence: Migrating shared temp-file assertions to isolated per-test directories eliminated sporadic parallel CI flakiness.
