# Candidate: Component Snapshot Dynamic Timestamp Fragility
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Mock dynamic timestamps and random ID generators inside component snapshot tests to prevent test suites from failing due to non-deterministic rendered values.
Source Context: Frontend component snapshot test suite
Evidence: UI snapshot tests broke on every run executed past midnight because rendered timestamps included the current minute and second values.
