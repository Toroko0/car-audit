# Candidate: CLI Config File World-Readable Permission Risk

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Initializing CLI developer configuration files containing credentials with default umask permissions exposes sensitive auth tokens to local unprivileged users; enforce strict user-only read permissions.
Source Context: Developer CLI tool credential storage and configuration manager
Evidence: Stored developer credentials file was written with default read permissions allowing unprivileged local system user access to authentication tokens.
