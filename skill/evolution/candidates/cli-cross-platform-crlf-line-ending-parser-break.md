# Candidate: CLI Cross Platform CRLF Line Ending Parser Break

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Parsing project configuration files or template scripts without normalizing CRLF line endings causes string matching, regex validation, and script interpreter shebang execution to fail on Windows environments.
Source Context: Developer CLI file parser and template execution engine
Evidence: Generated shell script templates failed during execution on Windows because line endings contained carriage return characters breaking shebang parsing.
