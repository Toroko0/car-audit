# Candidate: Unchecked ANSI Escape Sequences in Log Files
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Emitting ANSI color codes when stdout is redirected to non TTY pipes pollutes log files with raw escape sequences -> Check isatty or respect NO COLOR environment variable before rendering color codes.
Source Context: Developer CLI tool outputting status logs to files or CI build logs
Evidence: Piping CLI output into grep or log aggregators produces unreadable ANSI escape codes in plain text files
