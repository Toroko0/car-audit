# Candidate: Randomized Test Suite Not Logging Generated Seed

Target: playbooks/technology/software/infra-and-sre/automated-testing-and-qa.md
Rule: When property-based or shuffled test runs fail without printing the active random seed, engineers cannot reproduce intermittent ordering bugs locally and end up re-running CI blindly. Log the exact seed on every run and support passing that seed directly through the CLI to replay failures deterministically.
Source Context: continuous integration test runner configuration
Evidence: Automated testing reliability practices emphasize deterministic seed logging to turn transient ordering failures into reproducible defects.
