# Candidate: User Home Directory Config File Permission Denied Fallback

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Attempting to write CLI user configuration files to home directory in read-only container environments crashes the tool with EACCES permission denied errors. Fall back to XDG_CONFIG_HOME or system temporary directories.
Source Context: CLI user preferences and credential store loader
Evidence: Running CLI tool inside unprivileged Docker container crashed on startup due to read-only home directory.
