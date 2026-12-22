# Candidate: Flaky Test Blind Retry Masking Races
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Auto-retrying failing integration tests without quarantining or tracking retry rates hides real concurrency bugs until they hit production; emit flaky-test rate metrics and require root-cause investigation for any test retrying repeatedly.
Source Context: Continuous integration automated test harness
Evidence: An intermittent race condition passed green via automatic retries for weeks before surfacing as a customer-facing state corruption bug.
