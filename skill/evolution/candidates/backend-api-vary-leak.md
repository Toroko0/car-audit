# Candidate: Missing Vary Header Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Always include `Vary: Authorization` or `Vary: Cookie` when caching authenticated responses at the CDN level to prevent cross-user data leakage.
Source Context: CDN caching configuration
Evidence: User A received User B's personalized dashboard because the CDN cached the response solely based on the URL.
