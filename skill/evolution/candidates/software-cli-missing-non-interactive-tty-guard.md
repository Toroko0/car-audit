# Candidate: Interactive CLI Prompts Hanging Non-TTY CI Pipelines
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Rendering interactive confirmation prompts in a CLI without checking TTY availability or offering a non-interactive flag hangs automated pipelines until timeout. Detect non-TTY stdin and exit with a clear error unless an explicit confirmation flag is supplied.
Source Context: Developer CLI and automation tooling
Evidence: Automated build scripts stall indefinitely waiting for keyboard input on a headless runner
