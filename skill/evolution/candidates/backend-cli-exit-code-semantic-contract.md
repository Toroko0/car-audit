# Candidate: CLI Exit Code Zero Status Masking Lint Check Failure

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Exiting with status code 0 after printing linting or validation errors tricks CI pipelines into passing failing builds. Exit with code 1 for validation failures and code 2 for CLI usage errors.
Source Context: CLI linter and static code analyzer runner
Evidence: Linter printed 5 critical errors but returned exit code 0, allowing broken build to pass in CI.
