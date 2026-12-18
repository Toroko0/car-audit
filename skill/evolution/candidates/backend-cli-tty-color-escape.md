# Candidate: TTY Escape Code Injection
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Sanitize user input before printing to stdout in CLI tools. Avoid terminal escape sequence injection.
Source Context: CLI tool showing user profile
Evidence: An attacker hid malicious setup instructions by exploiting ANSI cursor movement codes.
