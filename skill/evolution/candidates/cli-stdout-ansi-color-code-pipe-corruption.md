# Candidate: CLI Stdout ANSI Color Code Pipe Corruption

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Emitting ANSI color escape codes into stdout streams when output is redirected to downstream commands or files corrupts machine-readable pipelines; inspect TTY state and NO_COLOR environment variable before emitting ANSI control sequences.
Source Context: Developer CLI formatted printer and stream output renderer
Evidence: Piping CLI stdout into JSON parser downstream failed with syntax error due to raw ANSI escape sequences embedded in text output stream.
