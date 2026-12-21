# Candidate: CLI Tools Write Progress Spinners to Stdout Breaking Pipe Composability
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Route status messages, warnings, and interactive progress spinners strictly to stderr while reserving stdout purely for structured machine-readable command output. Mixing decorative banners into stdout breaks JSON piping and shell automation scripts.
Source Context: Developer CLI tool printing status banners before emitting JSON results on standard output
Evidence: Downstream jq pipelines crashed parsing unexpected ASCII progress headers; moving logs to stderr and honoring NO_COLOR made CLI output safely pipeable.
