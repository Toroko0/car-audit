# Candidate: Runbook Rollback Omits Downstream Cache Invalidation Order

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Reverting an application binary without flushing dependent edge or session caches continues serving stale corrupted payloads after the incident is marked resolved. List cache purge commands in exact dependency order and verify clean responses before closing the incident bridge.
Source Context: Production service incident recovery runbook authoring and validation
Evidence: Service reliability practices require end-to-end recovery verification beyond process version rollback
