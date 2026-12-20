# Candidate: LLM API Key Client-Side Exposure
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Never initialize provider client SDKs directly in frontend web or mobile applications using raw secret keys; proxy all LLM requests through a secure backend gateway.
Source Context: Single-page frontend application integrating AI features
Evidence: Hardcoded commercial LLM secret API keys embedded in frontend JavaScript bundles were extracted by attackers and used to run unauthorized high-cost inference queries.
