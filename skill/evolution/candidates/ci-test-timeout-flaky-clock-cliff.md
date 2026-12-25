# Candidate: Midnight UTC Rollover Breaking Date-Sensitive Test Suites

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Integration tests that compute expected dates from local wall clock time fail intermittently when scheduled runs cross the midnight boundary in UTC. Inject a deterministic frozen clock fixture into every test case that compares dates or expirations.
Source Context: Automated continuous integration test pipeline running across global hours
Evidence: Service reliability guidance identifies nondeterministic time dependencies as a recurring source of flaky automation
