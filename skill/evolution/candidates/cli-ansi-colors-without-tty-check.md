# Candidate: CLI Tools Using Color Escape Codes Without TTY Detection Pollute Logs
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Emitting raw ANSI color and progress-spinner escape sequences unconditionally breaks downstream log parsers and produces unreadable CI output when stdout is redirected to files. Check terminal interactivity with isatty and honor the standard NO_COLOR environment variable before emitting escape codes.
Source Context: command-line developer tooling
Evidence: Piped log aggregators choked on raw cursor-rewrite sequences until automatic non-TTY plain output was enabled.
