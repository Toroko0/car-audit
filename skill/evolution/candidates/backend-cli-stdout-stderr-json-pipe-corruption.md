# Candidate: CLI Stdout Log Pollution Machine-Readable JSON Pipe Corruption

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Emitting human-readable diagnostic logs or progress spinners to stdout corrupts machine-readable JSON pipelines when piped to parsers. Direct all progress spinners, warnings, and diagnostic logs exclusively to stderr.
Source Context: CLI output formatter and logger interface
Evidence: cli --json | jq failed with JSON parse error because progress spinner text was written to stdout.
