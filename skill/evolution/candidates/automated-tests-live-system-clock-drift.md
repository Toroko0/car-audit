# Candidate: Automated Tests Depending on Live System Clock
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Writing date-math tests against real current system time introduces intermittent failures near midnight, DST jumps, or month-ends. Inject a controllable fake clock across time-sensitive unit tests.
Source Context: Automated QA unit test determinism
Evidence: CI suite turns red every final day of the month on a thirty-day billing offset assertion.
