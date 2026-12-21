# Candidate: AI Agent Tool Runner Lacking Allowlist Path Bound
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Allowing agent file tools to open arbitrary user-influenced strings without canonical root-prefix checks exposes path-traversal reads outside the project workspace. Resolve symlinks and enforce strict root confinement.
Source Context: Agent file tool security sandboxing
Evidence: Crafted prompt containing dot-dot segments reads files outside the repository directory.
