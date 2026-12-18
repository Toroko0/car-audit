# Candidate: Windows Backslash Path Separator Argument Quote Escape Bug

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Passing Windows paths ending in backslashes before trailing double quotes escapes the ending quote and breaks CLI argument parsers. Normalize paths to forward slashes or strip trailing backslashes before quoting arguments.
Source Context: Cross-platform CLI file path argument builder
Evidence: Argument C:\Users\path\ escaped closing quote, causing sub-shell syntax errors on Windows.
