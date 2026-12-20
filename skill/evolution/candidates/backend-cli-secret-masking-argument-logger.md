# Candidate: CLI Help Diagnostic Command Line Secret Exposure

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Logging raw process command line arguments in debug or crash reports exposes sensitive tokens passed via --token or --password flags. Redact sensitive flag values prior to logging CLI command lines.
Source Context: CLI crash handler and telemetry reporter
Evidence: CLI crash report submitted process.argv containing plaintext API token to error monitoring platform.
