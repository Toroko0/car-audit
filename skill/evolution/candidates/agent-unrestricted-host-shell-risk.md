# Candidate: AI Agent Security Grants Raw Shell Execution Without Command Allowlist
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Sandbox automated agent execution inside restricted containers with narrow scoped credentials and explicit network egress rules rather than granting unrestricted host shell access. Prompt-injected inputs can chain arbitrary local commands silently.
Source Context: Automated PR-review agent running untrusted repository scripts straight on a host runner
Evidence: Moving agent tool execution inside ephemeral least-privilege containers isolated untrusted inputs cleanly from host secrets.
