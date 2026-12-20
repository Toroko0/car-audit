# Candidate: Shared Singleton Test Pollution
Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Mutating shared static singletons or in-memory caches inside unit tests without teardown cleanup leaks state into subsequent test suites, causing non-deterministic test failures. Fix: Reset all singleton states in @AfterEach or @After teardown blocks or use dependency injection to isolate test instances.
Source Context: writing unit tests for a user session manager class.
Evidence: Running user_test.py individually passes, but running the entire test suite in parallel causes 5 unrelated tests to fail due to lingering mock tokens.
