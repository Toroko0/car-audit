# Candidate: Node.js require cache ignores test process.env overrides

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: Mutating `process.env` in a Node.js test after a module that reads `process.env` at top-level import time has been loaded has no effect because `require` caches exports on first load. Read environment variables lazily inside functions or reset the module cache between tests.
Source Context: Automated unit or integration test suite overriding feature flags via process.env
Evidence: Node.js module caching stores the initial exported object, causing subsequent `process.env` mutations in later test cases to be ignored.
