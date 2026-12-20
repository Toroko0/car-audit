# Candidate: CLI ANSI Escape Sequence Injection
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Strip or sanitize user-provided strings before rendering them to stdout in a terminal to prevent ANSI escape sequence injection attacks that can overwrite prior lines, obscure warnings, or spoof prompts.
Source Context: Node.js CLI tool displaying user profile data and log outputs
Evidence: An attacker set their username to an ANSI escape string `\x1b[2A\x1b[K[Trusted Admin]` which erased the CLI's security warning and spoofed an administrative output when the log was printed.