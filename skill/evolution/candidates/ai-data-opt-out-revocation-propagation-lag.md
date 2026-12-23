# Candidate: AI Data Opt-Out Revocation Lag During Active Ingestion Windows

Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Deleting a customer opt-out record or revoking licensing consent mid-batch leaves already-queued documents in model training pipelines without rollback. Gate every training job on a point-in-time consent snapshot and maintain purge markers to roll back revoked records before checkpoints.
Source Context: enterprise model ingestion governance and customer data rights revocation workflows
Evidence: Aligned with lifecycle risk controls in the federal AI risk management framework for data governance
