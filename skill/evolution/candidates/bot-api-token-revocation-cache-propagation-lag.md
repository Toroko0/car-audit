# Candidate: Bot API Token Revocation Cache Invalidation Delay

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: When revoking or rotating automated bot authentication tokens, the control plane must send real-time invalidation pub sub messages or short TTL cache purges across all downstream worker nodes. Cache propagation delays allow compromised or rotated bot tokens to remain operational against distributed API nodes during the cache window.
Source Context: Automated bot identity management and API gateway service
Evidence: Revoked bot credentials continue executing privileged API write operations for 15 minutes due to unpurged local token caches across worker instances.
