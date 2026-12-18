# Candidate: CLI Configuration Precedence Flag Environment Variable Inversion

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Overriding explicit CLI flags with environment variables or config files violates standard configuration precedence contracts CLI flag > env var > config file. Enforce explicit precedence evaluation order in argument parsers.
Source Context: CLI argument and environment variable configuration loader
Evidence: Command line flag --port 8080 was ignored because environment variable PORT=3000 overrode explicit CLI arguments.
