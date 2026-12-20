# Candidate: E2E Test Hardcoded Sleep Delays
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Avoid using hardcoded arbitrary sleep timers in E2E browser test suites, relying instead on explicit element state auto-waiting assertions to eliminate test flakiness.
Source Context: End-to-end browser test automation suite scripts
Evidence: Test suites failed intermittently on slower CI runners because hardcoded 2-second sleep delays expired before asynchronous network API responses finished loading.
