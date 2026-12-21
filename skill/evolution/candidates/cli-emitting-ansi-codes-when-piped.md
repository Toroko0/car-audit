# Candidate: CLI Tool Emitting ANSI Codes When Piped
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Writing colored ANSI escape codes unconditionally corrupts stdout when users redirect output to files or pipe into jq. Check TTY status and honor the NO_COLOR environment variable automatically.
Source Context: Developer command-line interface output formatting
Evidence: Automated CI script fails to parse JSON stdout containing hidden terminal color bytes.
