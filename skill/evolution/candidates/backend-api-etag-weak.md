# Candidate: Strong ETag Mismatch
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use Weak ETags (`W/"..."`) if the response payload might undergo semantic-preserving transformations (like gzip compression) by intermediate proxies.
Source Context: API entity caching
Evidence: Clients downloaded the full 5MB payload every time because a load balancer gzip-compressed the response, breaking the Strong ETag validation.
