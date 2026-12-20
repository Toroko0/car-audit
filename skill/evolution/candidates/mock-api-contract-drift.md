# Candidate: Mock API Contract Drift
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Regularly validate mocked third-party API integration tests against live provider schemas using contract testing frameworks to prevent silent client-server drift.
Source Context: Backend integration test suite mocking payment gateway responses
Evidence: The test suite passed 100% of its runs, but production checkout failed immediately after deployment because the third-party payment API modified a required request parameter payload.
