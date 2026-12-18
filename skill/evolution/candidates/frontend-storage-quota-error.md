# Candidate: Unhandled QuotaExceededError
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Wrap localStorage and sessionStorage write operations in try-catch blocks to safely fallback when the browser throws a QuotaExceededError.
Source Context: Analytics event batching
Evidence: The checkout flow broke entirely in Safari Private mode because the browser strictly enforced a 0MB storage quota.
