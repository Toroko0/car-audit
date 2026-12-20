# Candidate: CLI Config Write In-Place Truncation On SIGINT

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Overwriting developer tool configuration files directly rather than using atomic temporary write-and-rename patterns truncates state files to zero bytes if the process receives SIGINT mid-write.
Source Context: Developer tool persistent state and configuration manager
Evidence: Interrupting CLI configuration command execution truncated configuration file to zero bytes due to non-atomic in-place write operation.
