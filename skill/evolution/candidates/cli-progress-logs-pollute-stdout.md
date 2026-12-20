# Candidate: CLI Tools Writing Progress Logs to Stdout Break Pipes
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Printing spinners, banners, or human-readable status messages to stdout when outputting JSON or piped data corrupts downstream parsers like jq. Emit machine-readable results exclusively on stdout and route diagnostics, warnings, and progress indicators to stderr while respecting non-TTY detection.
Source Context: command-line developer utility design
Evidence: Piping a CLI command into a JSON parser fails unexpectedly whenever startup notices or progress lines share stdout with structured output.
