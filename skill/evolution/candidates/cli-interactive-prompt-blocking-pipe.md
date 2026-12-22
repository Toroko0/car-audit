# Candidate: CLI Interactive Prompt Blocking Pipe
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Waiting for interactive confirmation prompts when standard input is not a TTY causes automated scripts and pipelines to hang indefinitely; detect non-interactive streams and fail fast with a clear flag hint unless a yes flag is passed.
Source Context: Command-line deployment and maintenance utility
Evidence: A scheduled batch job invoking the CLI hung until timeout because stdin was redirected from dev null while the tool awaited a y-n prompt.
