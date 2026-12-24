# Candidate: No-Code Sync Hitting Page-Size Timeout Cliffs

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Configuring a no-code workflow to process an entire daily export in a single unpaginated step silently times out once row volume crosses the platform execution limit. Chunk incoming batches to explicit page sizes below the step timeout ceiling and track a durable high-water cursor.
Source Context: Operations CRM and spreadsheet integration reliability audit
Evidence: Reliability guidelines emphasize bounded batch sizes and idempotent checkpoints to prevent partial silent truncation at execution limits.
