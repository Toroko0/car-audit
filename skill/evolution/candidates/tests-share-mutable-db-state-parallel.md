# Candidate: Automated Test Suites Share Mutable Database State Across Parallel Workers
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Isolate parallel integration test workers using unique per-worker database schemas, transactions rolled back per test, or ephemeral containers. Shared mutable tables create flaky order-dependent failures that erode developer trust in CI.
Source Context: Backend test runner executing concurrent suites against a single seeded staging schema
Evidence: Random assertion failures appeared only under parallel execution when two tests mutated identical user rows; per-worker schema isolation eliminated flakiness completely.
