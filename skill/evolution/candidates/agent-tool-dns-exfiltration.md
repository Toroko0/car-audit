# Candidate: Agent Tool DNS Exfiltration
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Restrict autonomous agent browsing and code execution tools to strict outbound network domain allowlists to prevent prompt-injected data exfiltration via DNS lookups.
Source Context: Sandbox runtime executing agent-invoked network requests
Evidence: A prompt injection payload tricked the agent into embedding sensitive user session tokens into an external subdomain lookup request, exfiltrating secrets via DNS queries.
