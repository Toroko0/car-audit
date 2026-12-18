# Candidate: Non-Atomic File Overwrite Interrupt Config Truncation

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Overwriting configuration files directly using open and write calls leaves zero-byte truncated files if the CLI process is interrupted mid-write. Write to a hidden temporary file in the target directory and execute an atomic rename.
Source Context: CLI configuration file writer and state saver
Evidence: Interrupting cli config set with SIGINT left config.json truncated to 0 bytes.
