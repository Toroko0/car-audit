# Candidate: CLI Signal Trap Subprocess Orphan Leak

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Spawning background worker subprocesses in CLI tools without registering termination signal traps leaves orphaned child processes running on host ports and consuming system resources after parent process exits.
Source Context: Developer CLI tool background worker and process manager
Evidence: Terminating parent developer CLI tool with SIGINT left background web proxy process running on local port 8080.
