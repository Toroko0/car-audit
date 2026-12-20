# Candidate: CLI Verbose Log Environment Secret Exposure

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Enabling verbose debug output in CLI developer tools without applying regex redaction filters dumps authentication tokens and environment secrets into terminal logs and CI trace artifacts.
Source Context: Developer CLI tool diagnostic logger and output formatter
Evidence: Diagnostic verbose logging flag exposed plain text bearer tokens and environment credential secrets in continuous integration execution logs.
