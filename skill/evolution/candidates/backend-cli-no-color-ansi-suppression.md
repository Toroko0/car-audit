# Candidate: NO_COLOR Environment Variable ANSI Color Code Suppression

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Printing ANSI color escape codes when NO_COLOR is set or when stdout is redirected to a file litters log files with raw escape characters. Disable ANSI styling when NO_COLOR environment variable is present or stdout is not a TTY.
Source Context: CLI terminal color formatter and theme engine
Evidence: CLI output redirected to a log file contained unparsed escape sequences breaking log readers.
