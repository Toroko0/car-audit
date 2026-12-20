# Candidate: Flaky Test Sleep Dependency

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Using fixed Thread.sleep() or arbitrary delay timers in integration tests introduces test flakiness under heavy server load.
Source Context: Testing an asynchronous message processing pipeline in automated test runners.
Evidence: The integration test passes on fast developer laptops but fails 30% of the time on congested multi-tenant test runners.
