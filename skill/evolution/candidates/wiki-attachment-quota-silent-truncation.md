# Candidate: Oversized Architecture Attachments Break Automated Export Backups

Target: playbooks/operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers.md
Rule: Embedding multi-gigabyte video walkthroughs directly inside internal documentation pages blows past automated export size caps and silently skips critical runbooks during backup runs. Host raw media externally and keep only concise transcripts and diagrams inside operational articles.
Source Context: Internal operational documentation repository and automated backup archiving
Evidence: Single-file export limits on document platforms commonly truncate or abort archive jobs when embedded binary blobs exceed threshold caps.
