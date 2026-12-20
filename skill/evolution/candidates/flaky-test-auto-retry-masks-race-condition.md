# Candidate: Blind CI Test Auto-Retry Masks Real Concurrency Bugs
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Configuring CI pipelines to retry failing tests automatically until green without quarantining or tracking flake frequency suppresses genuine race conditions and timing regressions until they hit production. Alert on retry-pass rates and triage every flaky test with an explicit owner.
Source Context: Automated CI test suite retry policy and quality gate
Evidence: An intermittent deadlock slips into main because CI retries masked three consecutive initial test failures as harmless flakes.
