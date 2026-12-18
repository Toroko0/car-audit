# Candidate: Unquoted File Path Execution Space Truncation Error

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Executing child process binary paths containing spaces without explicit quote encapsulation truncates the command path at the first space. Wrap binary paths in quotes or pass arguments as array lists to child process APIs.
Source Context: CLI plugin and external tool invocation runner
Evidence: Invoking helper tool located in C:\Program Files\Tool\bin failed with C:\Program not found.
