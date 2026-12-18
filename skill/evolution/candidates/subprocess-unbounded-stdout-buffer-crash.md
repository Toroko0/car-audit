# Candidate: Subprocess Unbounded STDOUT Buffer Crash
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: When wrapping or spawning a child process from a CLI tool, stream the output via `spawn` rather than capturing it entirely in memory via `exec` to prevent `RangeError: maxBuffer exceeded` crashes on unexpectedly large outputs.
Source Context: Developer tooling wrapping git and build commands
Evidence: Running `exec('git log')` on a massive legacy repository exceeded Node's 1MB default stdout buffer, crashing the deployment script unexpectedly.